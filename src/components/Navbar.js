import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search, Globe, UserCircle } from "lucide-react";
import logo from "../assets/images/logo.jpg";
import {   FaUserCircle,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus } from "react-icons/fa";
export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const [langOpen, setLangOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );
  // "null"
  const isLoggedIn = Object.keys(user).length > 0;

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest(".lang-box")) {
        setLangOpen(false);
      }

      if (!e.target.closest(".profile-box")) {
        setProfileOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

const changeLanguage = (lang) => {

  // Save SchemeMate voice language
  localStorage.setItem("schemeMateLanguage", lang);

  // Notify FindScheme voice assistant
  window.dispatchEvent(
    new CustomEvent("schemeMateLanguageChanged", {
      detail: lang
    })
  );

  // Google Translate
  const select = document.querySelector(".goog-te-combo");

  if (select) {
    select.value = lang;
    select.dispatchEvent(new Event("change"));
  }

  setLangOpen(false);
};

  const navText = "text-[#0B3C91] hover:text-blue-600";

  const handleSearch = async () => {

    const query = searchQuery.trim();

    if (!query) {
      return;
    }

    try {

      const response = await fetch(
        `http://127.0.0.1:5000/api/search?q=${encodeURIComponent(query)}`
      );

      const data = await response.json();

      if (response.ok) {

        navigate("/search", {
          state: {
            schemes: data.schemes,
            query: query
          }
        });

      } else {

        navigate("/search", {
          state: {
            schemes: [],
            query: query
          }
        });

      }

    } catch (error) {

      console.error("SEARCH ERROR:", error);

      navigate("/search", {
        state: {
          schemes: [],
          query: query
        }
      });

    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isHome
          ? scrolled
            ? "bg-white shadow-md border-b border-gray-200"
            : "bg-transparent"
          : "bg-white shadow-sm border-b border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center">

        {/* LEFT LOGO */}

        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer flex-shrink-0"
        >
          <img
            src={logo}
            alt="SchemeMate"
            className="w-12 h-12 rounded-lg object-cover"
          />

          <div>
            <h1
              className={`text-2xl font-bold text-[#0B3C91] ${
                isHome && !scrolled
                  ? "text-blue"
                  : "text-[#0B3C91]"
              }`}
            >
              SchemeMate
            </h1>

            <p
              className={`text-xs transition ${
                isHome && !scrolled
                  ? "text-blue"
                  : "text-gray-500"
              }`}
            >
              Government Scheme Finder
            </p>
          </div>
        </div>

        {/* SEARCH */}

        <div className="flex-1 flex justify-center px-10">

          <div
            className={`flex items-center w-[460px] h-12 rounded-full px-5 transition
            ${
              isHome && !scrolled
                ? "bg-white/95"
                : "bg-white border border-gray-300 shadow-sm hover:shadow-md"
            }`}
          >

            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search Government Schemes..."
              className="ml-3 w-full outline-none bg-transparent text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="flex items-center gap-8 font-medium">
                    {/* HOME */}
          <span
            onClick={() => navigate("/")}
            className={`cursor-pointer transition ${navText}`}
          >
            Home
          </span>

         

          {/* ABOUT */}
          <span
            onClick={() => navigate("/about")}
            className={`cursor-pointer transition ${navText}`}
          >
            About
          </span>

          {/* CONTACT */}
          <span
            onClick={() => navigate("/contact")}
            className={`cursor-pointer transition ${navText}`}
          >
            Contact
          </span>

          {/* LANGUAGE */}

          <div className="relative lang-box">

            <Globe
              size={21}
              className={`cursor-pointer transition ${navText}`}
              onClick={(e) => {
                e.stopPropagation();
                setLangOpen(!langOpen);
              }}
            />

            {langOpen && (

              <div className="absolute right-0 mt-4 w-40 bg-white rounded-xl shadow-xl border overflow-hidden">

                <p
                  onClick={() => changeLanguage("en")}
                  className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                >
                  English
                </p>

                <p
                  onClick={() => changeLanguage("hi")}
                  className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                >
                  हिन्दी
                </p>

                <p
                  onClick={() => changeLanguage("mr")}
                  className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                >
                  Marathi
                </p>

              </div>

            )}

          </div>

{/* =====================================================
    PROFILE DROPDOWN
===================================================== */}

        <div className="relative profile-box">

            {/* PROFILE ICON */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                setProfileOpen(!profileOpen);
              }}
              className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
                isHome && !scrolled
                  ? "bg-white text-[#0B3C91]"
                  : "bg-[#0B3C91] text-white"
              }`}
            >
              <div className="w-11 h-11 rounded-full bg-blue-100 text-[#0B3C91] flex items-center justify-center flex-shrink-0">
                <FaUserCircle size={30} />
              </div>
            </div>

            {/* DROPDOWN */}
            {profileOpen && (
              <div className="absolute right-0 mt-4 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">

                {isLoggedIn ? (
                  <>
                    {/* USER INFORMATION */}
                    <div className="px-5 py-4 border-b border-gray-100">
                      <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-full bg-blue-100 text-[#0B3C91] flex items-center justify-center flex-shrink-0">
                          <FaUserCircle size={30} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-semibold text-[#0B3C91] truncate">
                            {user?.name || "User"}
                          </h3>

                          <p className="text-sm text-gray-500 truncate">
                            {user?.email || "Email not available"}
                          </p>
                        </div>

                      </div>
                    </div>

                    {/* MY PROFILE */}
                    <div
                      onClick={() => {
                        navigate("/profile");
                        setProfileOpen(false);
                      }}
                      className="px-5 py-3 hover:bg-gray-50 cursor-pointer transition flex items-center gap-3 text-gray-700"
                    >
                      <FaUserCircle size={17} />
                      <span>My Profile</span>
                    </div>

                    {/* LOGOUT */}
                    <div
                      onClick={() => {
                        localStorage.removeItem("user");
                        localStorage.removeItem("recentSchemes");

                        setProfileOpen(false);
                        navigate("/login");
                      }}
                      className="px-5 py-3 hover:bg-red-50 text-red-600 cursor-pointer transition flex items-center gap-3"
                    >
                      <FaSignOutAlt size={17} />
                      <span>Logout</span>
                    </div>
                  </>
                ) : (
                  <>
                    {/* LOGIN */}
                    <div
                      onClick={() => {
                        navigate("/login");
                        setProfileOpen(false);
                      }}
                      className="px-5 py-3 hover:bg-blue-50 cursor-pointer transition flex items-center gap-3 text-[#0B3C91]"
                    >
                      <FaSignInAlt size={17} />
                      <span>Login</span>
                    </div>

                    {/* REGISTER */}
                    <div
                      onClick={() => {
                        navigate("/register");
                        setProfileOpen(false);
                      }}
                      className="px-5 py-3 hover:bg-blue-50 cursor-pointer transition flex items-center gap-3 text-[#0B3C91]"
                    >
                      <FaUserPlus size={17} />
                      <span>Register</span>
                    </div>
                  </>
                )}

              </div>
            )}
          </div>
        </div>

      </div>

    </nav>
  );
}


