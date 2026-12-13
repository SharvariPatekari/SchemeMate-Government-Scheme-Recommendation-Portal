import os
import re
import time
import random
from io import BytesIO

from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_mail import Mail, Message
from gtts import gTTS

from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

import pymysql

# Load secrets from .env in the SAME folder as this app.py
try:
    from dotenv import load_dotenv
    ENV_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
    load_dotenv(ENV_FILE)
except ImportError:
    print("WARNING: python-dotenv is not installed. Run: pip install python-dotenv")


# ============================================================
# FLASK APP
# ============================================================

app = Flask(__name__)
CORS(app)

bcrypt = Bcrypt(app)

# ============================================================
# TEMPORARY OTP STORAGE
# ============================================================

otp_storage = {}

# ============================================================
# EMAIL CONFIGURATION  (values come from the .env file)
# ============================================================

app.config["MAIL_SERVER"] = "smtp.gmail.com"
app.config["MAIL_PORT"] = 587
app.config["MAIL_USE_TLS"] = True
app.config["MAIL_USE_SSL"] = False

# YOUR GMAIL ADDRESS
app.config["MAIL_USERNAME"] = os.getenv("MAIL_USERNAME", "").strip()
app.config["MAIL_PASSWORD"] = os.getenv("MAIL_PASSWORD", "").strip().replace(" ", "")
app.config["MAIL_TIMEOUT"] = 20

if not app.config["MAIL_USERNAME"] or not app.config["MAIL_PASSWORD"]:
    print("WARNING: MAIL_USERNAME or MAIL_PASSWORD is missing in .env")

app.config["MAIL_DEFAULT_SENDER"] = app.config["MAIL_USERNAME"]

mail = Mail(app)



# ============================================================
# GOOGLE CLIENT ID  (public value, safe to keep here)
# ============================================================

GOOGLE_CLIENT_ID = os.getenv(
    "GOOGLE_CLIENT_ID",
    "484307657602-lb2j0dpkevab5asmbp7q4252aivrk4v8.apps.googleusercontent.com"
)

# ============================================================
# MYSQL CONNECTION  (password comes from the .env file)
# ============================================================

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "127.0.0.1"),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", "pass@1319"),
    "database": os.getenv("DB_NAME", "schememate_db"),
    "port": int(os.getenv("DB_PORT", "3306")),
}

if not DB_CONFIG["password"]:
    print("WARNING: DB_PASSWORD is empty. Create a .env file (see .env.example).")

def get_db_connection():
    return pymysql.connect(
        host=DB_CONFIG["host"],
        user=DB_CONFIG["user"],
        password=DB_CONFIG["password"],
        database=DB_CONFIG["database"],
        port=DB_CONFIG["port"],
        charset="utf8mb4",          # Marathi / Hindi text
        autocommit=True,            # INSERT / UPDATE are saved automatically
        cursorclass=pymysql.cursors.DictCursor
    )

def close_db(cursor, conn):
    """Safely close cursor and connection."""
    if cursor:
        try:
            cursor.close()
        except Exception:
            pass
    if conn:
        try:
            conn.close()
        except Exception:
            pass

# ============================================================
# HOME 
# ============================================================

@app.route("/")
def home():
    return "SchemeMate Flask Backend Running"

# ============================================================
# REGISTER API 
# ============================================================

@app.route("/api/register", methods=["POST"])
def register():

    conn = None
    cursor = None

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "message": "No data received"
            }), 400

        name = data.get("name", "").strip()
        email = data.get("email", "").strip().lower()
        mobile = data.get("mobile", "").strip()
        password = data.get("password", "")

        # ----------------------------------------------------
        # VALIDATION
        # ----------------------------------------------------

        if not name or not email or not mobile or not password:
            return jsonify({
                "message": "All fields are required"
            }), 400

        # Email validation
        email_pattern = r"^[^\s@]+@[^\s@]+\.[^\s@]+$"

        if not re.match(email_pattern, email):
            return jsonify({
                "message": "Please enter a valid email address"
            }), 400

        # Mobile validation
        if not re.fullmatch(r"\d{10}", mobile):
            return jsonify({
                "message": "Mobile number must contain 10 digits"
            }), 400

        # Password validation
        if len(password) < 6:
            return jsonify({
                "message": "Password must contain at least 6 characters"
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        # ----------------------------------------------------
        # CHECK EMAIL
        # ----------------------------------------------------

        cursor.execute(
            "SELECT id FROM users WHERE email = %s",
            (email,)
        )

        if cursor.fetchone():
            return jsonify({
                "message": "Email already exists"
            }), 400

        # ----------------------------------------------------
        # CHECK MOBILE
        # ----------------------------------------------------

        cursor.execute(
            "SELECT id FROM users WHERE mobile = %s",
            (mobile,)
        )

        if cursor.fetchone():
            return jsonify({
                "message": "Mobile number already exists"
            }), 400

        # ----------------------------------------------------
        # HASH PASSWORD
        # ----------------------------------------------------

        hashed_password = bcrypt.generate_password_hash(
            password
        ).decode("utf-8")

        # ----------------------------------------------------
        # INSERT USER
        # ----------------------------------------------------

        cursor.execute(
            """
            INSERT INTO users
            (name, email, mobile, password)
            VALUES (%s, %s, %s, %s)
            """,
            (
                name,
                email,
                mobile,
                hashed_password
            )
        )

        return jsonify({
            "message": "Registration Successful"
        }), 201

    except Exception as e:

        print("REGISTER ERROR:", e)

        return jsonify({
            "message": "Server error during registration"
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# UPDATE PROFILE API
# ============================================================

# ============================================================
# UPDATE PROFILE API
# ============================================================

@app.route("/api/update-profile", methods=["PUT"])
def update_profile():

    conn = None
    cursor = None

    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received"
            }), 400

        # ----------------------------------------------------
        # GET USER DATA
        # ----------------------------------------------------

        user_id = data.get("id")

        name = str(
            data.get("name", "")
        ).strip()

        email = str(
            data.get("email", "")
        ).strip().lower()

        mobile = str(
            data.get("mobile", "")
        ).strip()

        # ----------------------------------------------------
        # USER ID VALIDATION
        # ----------------------------------------------------

        if not user_id:
            return jsonify({
                "success": False,
                "message": "User ID is required"
            }), 400

        # ----------------------------------------------------
        # NAME VALIDATION
        # ----------------------------------------------------

        if not name:
            return jsonify({
                "success": False,
                "message": "Name is required"
            }), 400

        if len(name) < 2:
            return jsonify({
                "success": False,
                "message": "Name must contain at least 2 characters"
            }), 400

        # Correct name pattern
        name_pattern = r"^[A-Za-z][A-Za-z .']*$"

        if not re.match(name_pattern, name):
            return jsonify({
                "success": False,
                "message": "Name can contain only letters and spaces"
            }), 400

        # ----------------------------------------------------
        # EMAIL VALIDATION
        # ----------------------------------------------------

        if not email:
            return jsonify({
                "success": False,
                "message": "Email is required"
            }), 400

        email_pattern = r"^[^\s@]+@[^\s@]+\.[^\s@]+$"

        if not re.match(email_pattern, email):
            return jsonify({
                "success": False,
                "message": "Please enter a valid email address"
            }), 400

        # ----------------------------------------------------
        # MOBILE VALIDATION
        # ----------------------------------------------------

        if not mobile:
            return jsonify({
                "success": False,
                "message": "Mobile number is required"
            }), 400

        mobile_pattern = r"^[6-9][0-9]{9}$"

        if not re.match(mobile_pattern, mobile):
            return jsonify({
                "success": False,
                "message": "Enter a valid 10-digit mobile number"
            }), 400

        # ----------------------------------------------------
        # DATABASE CONNECTION
        # ----------------------------------------------------

        conn = get_db_connection()
        cursor = conn.cursor()

        # ----------------------------------------------------
        # CHECK USER EXISTS
        # ----------------------------------------------------

        cursor.execute(
            """
            SELECT id, name, email, mobile
            FROM users
            WHERE id = %s
            """,
            (user_id,)
        )

        user = cursor.fetchone()

        if not user:
            return jsonify({
                "success": False,
                "message": "User not found"
            }), 404

        # ----------------------------------------------------
        # CHECK DUPLICATE EMAIL
        # ----------------------------------------------------

        cursor.execute(
            """
            SELECT id
            FROM users
            WHERE email = %s
            AND id != %s
            """,
            (email, user_id)
        )

        existing_email = cursor.fetchone()

        if existing_email:
            return jsonify({
                "success": False,
                "message":
                    "This email is already registered with another account"
            }), 409

        # ----------------------------------------------------
        # CHECK DUPLICATE MOBILE
        # ----------------------------------------------------

        cursor.execute(
            """
            SELECT id
            FROM users
            WHERE mobile = %s
            AND id != %s
            """,
            (mobile, user_id)
        )

        existing_mobile = cursor.fetchone()

        if existing_mobile:
            return jsonify({
                "success": False,
                "message":
                    "This mobile number is already registered with another account"
            }), 409

        # ----------------------------------------------------
        # UPDATE USER IN MYSQL
        # ----------------------------------------------------

        cursor.execute(
            """
            UPDATE users
            SET
                name = %s,
                email = %s,
                mobile = %s
            WHERE id = %s
            """,
            (
                name,
                email,
                mobile,
                user_id
            )
        )

        # autocommit=True in get_db_connection()
        # means this UPDATE is automatically saved.

        # ----------------------------------------------------
        # GET UPDATED USER
        # ----------------------------------------------------

        cursor.execute(
            """
            SELECT
                id,
                name,
                email,
                mobile
            FROM users
            WHERE id = %s
            """,
            (user_id,)
        )

        updated_user = cursor.fetchone()

        if not updated_user:
            return jsonify({
                "success": False,
                "message": "Unable to get updated user"
            }), 500

        # ----------------------------------------------------
        # RETURN UPDATED USER
        # ----------------------------------------------------

        return jsonify({
            "success": True,
            "message": "Profile updated successfully",
            "user": {
                "id": updated_user.get("id"),
                "name": updated_user.get("name"),
                "email": updated_user.get("email"),
                "mobile": updated_user.get("mobile")
            }
        }), 200

    except Exception as e:

        print("UPDATE PROFILE ERROR:", e)

        return jsonify({
            "success": False,
            "message": "Server error while updating profile"
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# FORGOT PASSWORD - SEND OTP
# ============================================================

@app.route("/api/forgot-password/send-otp", methods=["POST"])
def send_otp():

    conn = None
    cursor = None

    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received"
            }), 400

        email = str(data.get("email", "")).strip().lower()

        if not email:
            return jsonify({
                "success": False,
                "message": "Email is required"
            }), 400

        # ----------------------------------------------------
        # CHECK EMAIL CONFIGURATION
        # ----------------------------------------------------
        mail_username = app.config.get("MAIL_USERNAME")
        mail_password = app.config.get("MAIL_PASSWORD")

        if not mail_username:
            print("OTP ERROR: MAIL_USERNAME is missing in .env")
            return jsonify({
                "success": False,
                "message": "MAIL_USERNAME is missing in .env"
            }), 500

        if not mail_password:
            print("OTP ERROR: MAIL_PASSWORD is missing in .env")
            return jsonify({
                "success": False,
                "message": "MAIL_PASSWORD is missing in .env"
            }), 500

        # ----------------------------------------------------
        # CHECK USER
        # ----------------------------------------------------
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            SELECT id, name, email
            FROM users
            WHERE email = %s
            """,
            (email,)
        )

        user = cursor.fetchone()

        if not user:
            return jsonify({
                "success": False,
                "message": "No account found with this email"
            }), 404

        # ----------------------------------------------------
        # GENERATE OTP
        # ----------------------------------------------------
        otp = str(random.randint(100000, 999999))

        print("----------------------------------------")
        print("OTP REQUEST")
        print("Email:", email)
        print("Generated OTP:", otp)
        print("----------------------------------------")

        # ----------------------------------------------------
        # CREATE EMAIL
        # ----------------------------------------------------
        message = Message(
            subject="SchemeMate Password Reset OTP",
            sender=mail_username,
            recipients=[email]
        )

        message.body = f"""
Hello {user['name']},

Your SchemeMate password reset OTP is:

{otp}

This OTP is valid for 5 minutes.

Do not share this OTP with anyone.

If you did not request a password reset, please ignore this email.

Regards,
SchemeMate Team
"""

        # ----------------------------------------------------
        # SEND EMAIL
        # ----------------------------------------------------
        try:
            mail.send(message)

            print("----------------------------------------")
            print("OTP EMAIL SENT SUCCESSFULLY")
            print("To:", email)
            print("----------------------------------------")

        except Exception as mail_error:

            print("----------------------------------------")
            print("SMTP / EMAIL ERROR")
            print("Error Type:", type(mail_error).__name__)
            print("Error:", str(mail_error))
            print("----------------------------------------")

            return jsonify({
                "success": False,
                "message": "Unable to send OTP email. Check Gmail SMTP/App Password settings.",
                "error": str(mail_error)
            }), 500

        # ----------------------------------------------------
        # SAVE OTP ONLY AFTER EMAIL IS SENT
        # ----------------------------------------------------
        otp_storage[email] = {
            "otp": otp,
            "expires_at": time.time() + 300,
            "verified": False
        }

        return jsonify({
            "success": True,
            "message": "OTP sent successfully to your email"
        }), 200

    except Exception as e:

        print("----------------------------------------")
        print("SEND OTP ERROR")
        print("Error Type:", type(e).__name__)
        print("Error:", str(e))
        print("----------------------------------------")

        return jsonify({
            "success": False,
            "message": "Failed to send OTP",
            "error": str(e)
        }), 500

    finally:
        close_db(cursor, conn)


# ============================================================
# FORGOT PASSWORD - VERIFY OTP
# ============================================================

@app.route("/api/forgot-password/verify-otp", methods=["POST"])
def verify_otp():

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received"
            }), 400

        email = str(data.get("email", "")).strip().lower()
        otp = str(data.get("otp", "")).strip()

        if not email or not otp:
            return jsonify({
                "success": False,
                "message": "Email and OTP are required"
            }), 400

        stored_data = otp_storage.get(email)

        if not stored_data:
            return jsonify({
                "success": False,
                "message": "OTP not found. Please request a new OTP."
            }), 400

        # ----------------------------------------------------
        # CHECK EXPIRY
        # ----------------------------------------------------
        if time.time() > stored_data["expires_at"]:

            del otp_storage[email]

            return jsonify({
                "success": False,
                "message": "OTP has expired. Please request a new OTP."
            }), 400

        # ----------------------------------------------------
        # CHECK OTP
        # ----------------------------------------------------
        if otp != stored_data["otp"]:

            return jsonify({
                "success": False,
                "message": "Invalid OTP"
            }), 400

        # ----------------------------------------------------
        # OTP VERIFIED
        # ----------------------------------------------------
        otp_storage[email]["verified"] = True

        print("OTP VERIFIED SUCCESSFULLY:", email)

        return jsonify({
            "success": True,
            "message": "OTP verified successfully"
        }), 200

    except Exception as e:

        print("----------------------------------------")
        print("VERIFY OTP ERROR")
        print("Error Type:", type(e).__name__)
        print("Error:", str(e))
        print("----------------------------------------")

        return jsonify({
            "success": False,
            "message": "OTP verification failed",
            "error": str(e)
        }), 500


# ============================================================
# FORGOT PASSWORD - RESET PASSWORD
# ============================================================

@app.route("/api/forgot-password/reset", methods=["POST"])
def reset_password():

    conn = None
    cursor = None

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received"
            }), 400

        email = str(data.get("email", "")).strip().lower()
        new_password = data.get("new_password", "")

        if not email or not new_password:
            return jsonify({
                "success": False,
                "message": "Email and new password are required"
            }), 400

        if len(new_password) < 6:
            return jsonify({
                "success": False,
                "message": "Password must be at least 6 characters"
            }), 400

        # ----------------------------------------------------
        # CHECK VERIFIED OTP
        # ----------------------------------------------------
        stored_data = otp_storage.get(email)

        if not stored_data or not stored_data.get("verified"):
            return jsonify({
                "success": False,
                "message": "Please verify OTP before resetting password"
            }), 400

        if time.time() > stored_data["expires_at"]:

            del otp_storage[email]

            return jsonify({
                "success": False,
                "message": "OTP verification has expired. Please try again."
            }), 400

        # ----------------------------------------------------
        # HASH PASSWORD
        # ----------------------------------------------------
        hashed_password = bcrypt.generate_password_hash(
            new_password
        ).decode("utf-8")

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            UPDATE users
            SET password = %s
            WHERE email = %s
            """,
            (hashed_password, email)
        )

        # ----------------------------------------------------
        # REMOVE OTP
        # ----------------------------------------------------
        del otp_storage[email]

        return jsonify({
            "success": True,
            "message": "Password reset successfully"
        }), 200

    except Exception as e:

        print("----------------------------------------")
        print("RESET PASSWORD ERROR")
        print("Error Type:", type(e).__name__)
        print("Error:", str(e))
        print("----------------------------------------")

        return jsonify({
            "success": False,
            "message": "Password reset failed",
            "error": str(e)
        }), 500

    finally:
        close_db(cursor, conn)


# ============================================================
# GOOGLE LOGIN / REGISTER
# ============================================================

@app.route("/api/google-login", methods=["POST"])
def google_login():

    conn = None
    cursor = None

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "message": "No data received"
            }), 400

        credential = data.get("credential")

        if not credential:
            return jsonify({
                "message": "Google credential is required"
            }), 400

        # ----------------------------------------------------
        # VERIFY GOOGLE TOKEN
        # ----------------------------------------------------

        try:

            google_user = id_token.verify_oauth2_token(
                credential,
                google_requests.Request(),
                GOOGLE_CLIENT_ID
            )

        except Exception as e:

            print("GOOGLE TOKEN ERROR:", e)

            return jsonify({
                "message": "Invalid Google credential"
            }), 401

        # ----------------------------------------------------
        # GET GOOGLE USER DATA
        # ----------------------------------------------------

        name = google_user.get("name", "").strip()
        email = google_user.get("email", "").strip().lower()

        if not email:
            return jsonify({
                "message": "Google account email not found"
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        # ----------------------------------------------------
        # CHECK EXISTING USER
        # ----------------------------------------------------

        cursor.execute(
            "SELECT * FROM users WHERE email = %s",
            (email,)
        )

        user = cursor.fetchone()

        if user:
            return jsonify({
                "message": "Google Login Successful",
                "user": {
                    "id": user.get("id"),
                    "name": user.get("name"),
                    "email": user.get("email"),
                    "mobile": user.get("mobile")
                }
            }), 200

        # ----------------------------------------------------
        # NEW GOOGLE USER
        # ----------------------------------------------------

        cursor.execute(
            """
            INSERT INTO users
            (name, email, mobile, password)
            VALUES (%s, %s, %s, %s)
            """,
            (name, email, None, None)
        )

        user_id = cursor.lastrowid

        return jsonify({
            "message": "Google Registration Successful",
            "user": {
                "id": user_id,
                "name": name,
                "email": email,
                "mobile": None
            }
        }), 201

    except Exception as e:

        print("GOOGLE AUTH ERROR:", e)

        return jsonify({
            "message": "Server error during Google authentication"
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# LOGIN API
# ============================================================

@app.route("/api/login", methods=["POST"])
def login():

    conn = None
    cursor = None

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "message": "No data received"
            }), 400

        mode = data.get("mode")
        input_value = data.get("input", "").strip()
        password = data.get("password", "")

        if not input_value or not password:
            return jsonify({
                "message": "Please enter all details"
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        # ----------------------------------------------------
        # EMAIL LOGIN / MOBILE LOGIN
        # ----------------------------------------------------

        if mode == "email":

            cursor.execute(
                "SELECT * FROM users WHERE email = %s",
                (input_value.lower(),)
            )

        elif mode == "mobile":

            cursor.execute(
                "SELECT * FROM users WHERE mobile = %s",
                (input_value,)
            )

        else:

            return jsonify({
                "message": "Invalid login mode"
            }), 400

        user = cursor.fetchone()

        if not user:
            return jsonify({
                "message": "User not found"
            }), 401

        # ----------------------------------------------------
        # GOOGLE USER (no password)
        # ----------------------------------------------------

        if not user.get("password"):
            return jsonify({
                "message":
                    "This account uses Google Login. Please continue with Google."
            }), 401

        # ----------------------------------------------------
        # PASSWORD CHECK
        # ----------------------------------------------------

        if not bcrypt.check_password_hash(user["password"], password):
            return jsonify({
                "message": "Incorrect password"
            }), 401

        return jsonify({
            "message": "Login Successful",
            "user": {
                "id": user.get("id"),
                "name": user.get("name"),
                "email": user.get("email"),
                "mobile": user.get("mobile")
            }
        }), 200

    except Exception as e:

        print("LOGIN ERROR:", e)

        return jsonify({
            "message": "Server error during login"
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# GENERAL SEARCH API
# ============================================================

@app.route("/api/search", methods=["GET"])
def search_schemes():

    conn = None
    cursor = None

    try:

        query = request.args.get("q", "").strip().lower()

        if not query:
            return jsonify({
                "success": False,
                "message": "Search query is required",
                "schemes": []
            }), 400

        query = re.sub(r"\s+", " ", query)

        escaped_query = re.escape(query)

        search_pattern = (
            rf"(^|[^a-zA-Z0-9])"
            rf"{escaped_query}"
            rf"(s|es)?"
            rf"([^a-zA-Z0-9]|$)"
        )

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            SELECT DISTINCT

                m.id,
                m.scheme_name,
                m.scheme_url,
                m.description,
                m.benefits,
                m.eligibility,
                m.documents_required,
                m.application_process,
                m.official_apply_link,
            

                e.beneficiary,
                e.gender,
                e.caste,
                e.education,
                e.occupation

            FROM maharashtra_schemes AS m

            LEFT JOIN eligibility_table AS e
                ON LOWER(TRIM(m.scheme_name))
                =
                LOWER(TRIM(e.scheme_name))

            WHERE

                LOWER(COALESCE(m.scheme_name, '')) REGEXP %s
                OR LOWER(COALESCE(m.description, '')) REGEXP %s
                OR LOWER(COALESCE(m.benefits, '')) REGEXP %s
                OR LOWER(COALESCE(m.eligibility, '')) REGEXP %s
                OR LOWER(COALESCE(e.beneficiary, '')) REGEXP %s
                OR LOWER(COALESCE(e.gender, '')) REGEXP %s
                OR LOWER(COALESCE(e.caste, '')) REGEXP %s
                OR LOWER(COALESCE(e.education, '')) REGEXP %s
                OR LOWER(COALESCE(e.occupation, '')) REGEXP %s

            ORDER BY m.scheme_name ASC
            """,
            (search_pattern,) * 9
        )

        schemes = cursor.fetchall()

        return jsonify({
            "success": True,
            "count": len(schemes),
            "schemes": schemes
        }), 200

    except Exception as e:

        print("SEARCH ERROR:", e)

        return jsonify({
            "success": False,
            "message": "Server error while searching schemes",
            "schemes": []
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# RECOMMEND / FIND ELIGIBLE SCHEMES
# ============================================================

def normalize(value):
    """lowercase + trim + single spaces"""
    if value is None:
        return ""
    return " ".join(str(value).lower().strip().split())

def split_values(value, default="All"):
    """'Male, Female' -> ['male', 'female']"""
    text = normalize(value or default)
    return [normalize(x) for x in text.split(",")]

BENEFICIARY_ALIASES = {
    "labourer": ["labourer", "labour", "labor", "worker"],
    "worker": ["worker", "labourer", "labour", "labor"],
    "student": ["student", "students"],
    "farmer": ["farmer", "farmers"],
    "women": ["women", "woman"],
    "pregnant women": ["pregnant women", "pregnant woman"],
    "person with disability": ["person with disability", "disability", "disabled"],
    "senior citizen": ["senior citizen", "senior citizens"],
}

FEMALE_BENEFICIARIES = ["women", "pregnant women", "widow"]

@app.route("/api/recommend", methods=["POST"])
def recommend():

    conn = None
    cursor = None

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "message": "No user data received"
            }), 400

        # ====================================================
        # USER INPUT
        # ====================================================

        name = str(data.get("name", "")).strip()
        age = data.get("age")
        gender = normalize(data.get("gender", ""))
        state = normalize(data.get("state", ""))
        caste = normalize(data.get("caste", ""))
        beneficiary = normalize(data.get("beneficiary", ""))

        # ====================================================
        # AGE VALIDATION
        # ====================================================

        if age is None or str(age).strip() == "":
            return jsonify({
                "message": "Age is required"
            }), 400

        try:
            age = int(age)
        except (ValueError, TypeError):
            return jsonify({
                "message": "Age must be a number"
            }), 400

        if age < 0 or age > 120:
            return jsonify({
                "message": "Please enter a valid age"
            }), 400

        # ====================================================
        # LOAD DATA
        # ====================================================

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            SELECT
                scheme_name,
                min_age,
                max_age,
                gender,
                caste,
                beneficiary,
                education,
                occupation,
                disability,
                widow,
                student,
                farmer,
                required_documents,
                official_apply_link
            FROM eligibility_table
            """
        )

        eligibility_rows = cursor.fetchall()

        cursor.execute(
            """
            SELECT
                scheme_name,
                scheme_name_mr,
                scheme_name_hi,
                scheme_url,
                description,
                benefits,
                eligibility,
                documents_required,
                application_process,
                official_apply_link
            FROM maharashtra_schemes
            """
        )

        scheme_rows = cursor.fetchall()

        # ====================================================
        # SCHEME DICTIONARY
        # ====================================================

        scheme_details = {}

        for scheme in scheme_rows:
            key = normalize(scheme.get("scheme_name"))
            if key:
                scheme_details[key] = scheme

        # ====================================================
        # FIND ELIGIBLE SCHEMES
        # ====================================================

        eligible_schemes = []

        for row in eligibility_rows:

            scheme_name = row.get("scheme_name")

            if not scheme_name:
                continue

            relevance_score = 0

            # =================================================
            # AGE CHECK
            # =================================================

            min_age = row.get("min_age")
            max_age = row.get("max_age")

            age_match = True

            if min_age is not None:
                try:
                    if age < int(min_age):
                        age_match = False
                except (ValueError, TypeError):
                    pass

            if max_age is not None:
                try:
                    if age > int(max_age):
                        age_match = False
                except (ValueError, TypeError):
                    pass

            if not age_match:
                continue

            relevance_score += 20

            # =================================================
            # GENDER CHECK
            # =================================================

            gender_values = split_values(row.get("gender"))

            gender_match = (
                "all" in gender_values
                or not gender
                or gender == "all"
                or gender in gender_values
            )

            if not gender_match:
                continue

            if (
                gender
                and gender != "all"
                and gender in gender_values
                and "all" not in gender_values
            ):
                relevance_score += 25

            # =================================================
            # CASTE / CATEGORY CHECK
            # =================================================

            caste_values = split_values(row.get("caste"))

            caste_match = (
                "all" in caste_values
                or not caste
                or caste == "all"
                or caste in caste_values
            )

            if not caste_match:
                continue

            if (
                caste
                and caste != "all"
                and caste in caste_values
                and "all" not in caste_values
            ):
                relevance_score += 15

            # =================================================
            # BENEFICIARY CHECK (with aliases)
            # =================================================

            beneficiary_values = split_values(row.get("beneficiary"))

            allowed_beneficiaries = BENEFICIARY_ALIASES.get(
                beneficiary,
                [beneficiary]
            )

            beneficiary_match = (
                "all" in beneficiary_values
                or not beneficiary
                or beneficiary == "all"
                or any(v in beneficiary_values for v in allowed_beneficiaries)
            )

            if not beneficiary_match:
                continue

            if (
                beneficiary
                and beneficiary != "all"
                and "all" not in beneficiary_values
                and any(v in beneficiary_values for v in allowed_beneficiaries)
            ):
                relevance_score += 40

            # =================================================
            # WOMEN-SPECIFIC BENEFICIARY
            # =================================================

            if beneficiary in FEMALE_BENEFICIARIES and gender != "female":
                continue

            # =================================================
            # FIND SCHEME DETAILS (exact, then partial name)
            # =================================================

            key = normalize(scheme_name)

            scheme = scheme_details.get(key)

            if not scheme:
                for db_scheme_name, db_scheme in scheme_details.items():
                    if key in db_scheme_name or db_scheme_name in key:
                        scheme = db_scheme
                        break

            if not scheme:
                print("Scheme details not found:", scheme_name)
                continue

            # =================================================
            # ADD COMPLETE SCHEME
            # =================================================

            eligible_schemes.append({

                "scheme_name":
                    scheme.get("scheme_name", scheme_name),

                "scheme_name_mr":
                    scheme.get("scheme_name_mr") or "",

                "scheme_name_hi":
                    scheme.get("scheme_name_hi") or "",

                "scheme_url":
                    scheme.get("scheme_url", ""),

                "description":
                    scheme.get("description", ""),

                "benefits":
                    scheme.get("benefits", ""),

                "eligibility":
                    scheme.get("eligibility", ""),

                "documents_required":
                    scheme.get("documents_required", ""),

                "application_process":
                    scheme.get("application_process", ""),

                "official_apply_link":
                    scheme.get("official_apply_link", ""),

                "state":
                    state,

                "gender":
                    row.get("gender", ""),

                "caste":
                    row.get("caste", ""),

                "beneficiary":
                    row.get("beneficiary", ""),

                "relevance_score":
                    relevance_score
            })

        # ====================================================
        # REMOVE DUPLICATES (keep the best score)
        # ====================================================

        unique_schemes = {}

        for scheme in eligible_schemes:

            key = normalize(scheme["scheme_name"])

            if (
                key not in unique_schemes
                or scheme["relevance_score"] > unique_schemes[key]["relevance_score"]
            ):
                unique_schemes[key] = scheme

        eligible_schemes = list(unique_schemes.values())

        # ====================================================
        # SORT BY SCORE
        # ====================================================

        eligible_schemes.sort(
            key=lambda x: x["relevance_score"],
            reverse=True
        )

        print("User:", name)
        print("Age:", age)
        print("Gender:", gender)
        print("State:", state)
        print("Category:", caste)
        print("Beneficiary:", beneficiary)
        print("Eligible schemes:", len(eligible_schemes))

        return jsonify({
            "success": True,
            "count": len(eligible_schemes),
            "schemes": eligible_schemes
        }), 200

    except Exception as e:

        print("RECOMMEND ERROR:", e)

        return jsonify({
            "success": False,
            "message": "Server error while finding eligible schemes",
            "schemes": []
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# CATEGORY SCHEMES API
# ============================================================

@app.route("/api/category-schemes", methods=["GET"])
def get_category_schemes():

    conn = None
    cursor = None

    try:

        category = request.args.get("category", "").strip()

        if not category:
            return jsonify({
                "success": False,
                "message": "Category is required",
                "schemes": []
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            SELECT

                id,
                scheme_name,
                scheme_url,
                description,
                benefits,
                eligibility,
                documents_required,
                application_process,
                official_apply_link,
                category

            FROM maharashtra_schemes

            WHERE LOWER(TRIM(category)) = LOWER(TRIM(%s))

            ORDER BY scheme_name ASC
            """,
            (category,)
        )

        schemes = cursor.fetchall()

        return jsonify({
            "success": True,
            "category": category,
            "count": len(schemes),
            "schemes": schemes
        }), 200

    except Exception as e:

        print("CATEGORY ERROR:", e)

        return jsonify({
            "success": False,
            "message": "Server error while loading category schemes",
            "schemes": []
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# CATEGORY COUNTS API  (number of schemes shown on each card)
# ============================================================

@app.route("/api/category-counts", methods=["GET"])
def get_category_counts():

    conn = None
    cursor = None

    try:

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            SELECT
                TRIM(category) AS category,
                COUNT(*) AS total
            FROM maharashtra_schemes
            WHERE category IS NOT NULL
              AND TRIM(category) <> ''
            GROUP BY TRIM(category)
            """
        )

        rows = cursor.fetchall()

        counts = {
            row["category"]: row["total"]
            for row in rows
        }

        return jsonify({
            "success": True,
            "counts": counts
        }), 200

    except Exception as e:

        print("CATEGORY COUNTS ERROR:", e)

        return jsonify({
            "success": False,
            "message": "Server error while loading category counts",
            "counts": {}
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# SEARCH SCHEMES BY NAME
# ============================================================

@app.route("/api/search-schemes", methods=["GET"])
def search_schemes_by_name():

    conn = None
    cursor = None

    try:

        query = request.args.get("query", "").strip()

        if not query:
            return jsonify({
                "success": False,
                "message": "Search query is required",
                "schemes": []
            }), 400

        # ----------------------------------------------------
        # NORMALIZE SEARCH QUERY
        # ----------------------------------------------------

        query = query.lower()
        query = re.sub(r"[^a-zA-Z0-9\s]", " ", query)
        query = re.sub(r"\s+", " ", query).strip()

        words = query.split()

        if not words:
            return jsonify({
                "success": True,
                "query": query,
                "count": 0,
                "schemes": []
            }), 200

        # ----------------------------------------------------
        # SQL CONDITIONS
        # ----------------------------------------------------

        conditions = " AND ".join(
            [
                """
                LOWER(
                    REGEXP_REPLACE(
                        scheme_name,
                        '[^a-zA-Z0-9 ]',
                        ''
                    )
                ) LIKE %s
                """
                for _ in words
            ]
        )

        parameters = [f"%{word}%" for word in words]

        conn = get_db_connection()
        cursor = conn.cursor()

        sql = f"""
            SELECT

                id,
                scheme_name,
                scheme_url,
                description,
                benefits,
                eligibility,
                documents_required,
                application_process,
                official_apply_link,
                category

            FROM maharashtra_schemes

            WHERE {conditions}

            ORDER BY scheme_name ASC
        """

        cursor.execute(sql, parameters)

        schemes = cursor.fetchall()

        return jsonify({
            "success": True,
            "query": query,
            "count": len(schemes),
            "schemes": schemes
        }), 200

    except Exception as e:

        print("SEARCH BY NAME ERROR:", e)

        return jsonify({
            "success": False,
            "message": "Server error while searching schemes",
            "schemes": []
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# GET ALL SCHEMES API
# ============================================================

@app.route("/api/all-schemes", methods=["GET"])
def get_all_schemes():

    conn = None
    cursor = None

    try:

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            SELECT

                id,
                scheme_name,
                scheme_url,
                description,
                benefits,
                eligibility,
                documents_required,
                application_process,
                official_apply_link,
                

            FROM maharashtra_schemes

            ORDER BY scheme_name ASC
            """
        )

        schemes = cursor.fetchall()

        return jsonify({
            "success": True,
            "count": len(schemes),
            "schemes": schemes
        }), 200

    except Exception as e:

        print("ALL SCHEMES ERROR:", e)

        return jsonify({
            "success": False,
            "message": "Server error while loading all schemes",
            "schemes": []
        }), 500

    finally:

        close_db(cursor, conn)

# ============================================================
# TEXT TO SPEECH API  (audio is created in memory, no files)
# ============================================================

@app.route("/api/tts", methods=["POST"])
def text_to_speech():

    try:

        data = request.get_json() or {}

        text = data.get("text", "")
        language = data.get("language", "en")

        if not text:
            return jsonify({
                "success": False,
                "message": "Text is required"
            }), 400

        if language == "mr":
            tts_language = "mr"
        elif language == "hi":
            tts_language = "hi"
        else:
            tts_language = "en"

        audio_buffer = BytesIO()

        gTTS(
            text=text,
            lang=tts_language,
            slow=False
        ).write_to_fp(audio_buffer)

        audio_buffer.seek(0)

        return send_file(audio_buffer, mimetype="audio/mpeg")

    except Exception as e:

        print("TTS ERROR:", e)

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

# ============================================================
# RUN APPLICATION
# ============================================================

if __name__ == "__main__":

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000,
        use_reloader=False
    )
