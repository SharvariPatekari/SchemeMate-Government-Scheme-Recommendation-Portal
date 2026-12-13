# SchemeMate – Government Scheme Recommendation Portal

## 📌 Project Overview
SchemeMate is a web-based Government Scheme Recommendation Portal developed to help people find suitable Maharashtra government schemes based on their eligibility.

Users enter details such as age, gender, caste, and beneficiary type. The system checks their information and recommends relevant government schemes.

## 🎯 Objectives
- Make government schemes easier to find.
- Help users identify schemes suitable for their eligibility.
- Reduce the time spent searching for scheme information.
- Provide scheme benefits, required documents, and application details in one place.

## ✨ Features
- User Registration and Login
- Google Authentication
- Forgot Password using OTP
- Eligibility-Based Scheme Recommendations
- Keyword-Based Scheme Search
- Scheme Details and Benefits
- Required Documents and Application Process
- Save and Download Schemes
- User Profile
- Recently Viewed Schemes
- English and Marathi Language Support
- Voice Assistant

## 🛠️ Technologies Used

**Frontend:**
- React.js
- JavaScript
- HTML
- CSS
- Bootstrap / Tailwind CSS (as used in the project)

**Backend:**
- Python
- Flask
- Flask-CORS
- Flask-Bcrypt
- PyMySQL

**Database:**
- MySQL

## ⚙️ How the Project Works
1. Users register or log in to the portal.
2. They enter their personal and eligibility details.
3. The frontend sends the information to the Flask backend through an API.
4. The backend retrieves scheme information from the MySQL database.
5. The system checks eligibility using predefined rules.
6. Matching schemes receive relevance scores and are ranked.
7. Recommended schemes are displayed on the frontend.

## 🧠 Recommendation System
SchemeMate uses a rule-based eligibility matching system with weighted relevance scoring.

The system considers:
- Age
- Gender
- Caste
- Beneficiary Type

Matching conditions receive scores, and schemes are arranged according to their relevance. This helps display the most suitable schemes first.

## 🏗️ System Architecture
**React.js → Flask Backend → MySQL Database → Flask Backend → React.js**

## 🚀 Future Scope
- Add more government schemes from other states.
- Improve scheme information updates.
- Introduce machine-learning-based recommendations.
- Add more regional languages.
- Improve voice assistant functionality.

## 🎓 Project Purpose
The main purpose of SchemeMate is to make government scheme information easier to access and help people find suitable schemes without searching multiple websites.

## 👩‍💻 Project Type
Final Year B.Tech – Artificial Intelligence and Data Science Project
