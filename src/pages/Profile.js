
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhoneAlt,
  FaBookmark,
  FaDownload,
  FaSignOutAlt,
  FaTrash,
  FaArrowLeft,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";
import "../styles/style.css";

export default function Profile() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [recentSchemes, setRecentSchemes] = useState([]);
  const [savedSchemes, setSavedSchemes] = useState([]);
  const [downloadedSchemes, setDownloadedSchemes] = useState([]);

  const [showSaved, setShowSaved] = useState(false);
  const [showDownloads, setShowDownloads] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  // Safely load data from localStorage.
  const readLocalStorage = (key) => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return data;
    } catch (error) {
      console.error(`Error reading ${key}:`, error);
      return [];
    }
  };

  // Load profile and scheme lists.
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);

        setUser(parsedUser);
        setEditForm({
          name: parsedUser.name || "",
          email: parsedUser.email || "",
          mobile: parsedUser.mobile || "",
        });
      }
    } catch (error) {
      console.error("Error reading user data:", error);
    }

    const recent = readLocalStorage("recentSchemes");
    const saved = readLocalStorage("savedSchemes");
    const downloaded = readLocalStorage("downloadedSchemes");

    setRecentSchemes(Array.isArray(recent) ? recent.slice(0, 10) : []);
    setSavedSchemes(Array.isArray(saved) ? saved : []);
    setDownloadedSchemes(
      Array.isArray(downloaded) ? downloaded : []
    );
  }, [location.pathname]);

  // Open Edit Profile.
  const handleEditProfile = () => {
    setEditForm({
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
    });

    setProfileMessage("");
    setProfileError("");
    setShowEditProfile(true);
    setShowSaved(false);
    setShowDownloads(false);
  };

  // Handle profile form changes.
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save profile changes.
  const handleSaveProfile = async (e) => {
    e.preventDefault();

    setProfileMessage("");
    setProfileError("");

    if (!editForm.name.trim()) {
      setProfileError("Please enter your name.");
      return;
    }

    if (!editForm.email.trim()) {
      setProfileError("Please enter your email.");
      return;
    }

    if (!editForm.mobile.trim()) {
      setProfileError("Please enter your mobile number.");
      return;
    }

    try {
      setSavingProfile(true);

      const response = await fetch(
        "http://127.0.0.1:5000/api/update-profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: user?.id,
            name: editForm.name.trim(),
            email: editForm.email.trim().toLowerCase(),
            mobile: editForm.mobile.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setProfileError(
          data.message || "Failed to update profile."
        );
        return;
      }

      const updatedUser = data.user;

      if (!updatedUser) {
        setProfileError("User information was not returned by the server.");
        return;
      }

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUser(updatedUser);

      setEditForm({
        name: updatedUser.name || "",
        email: updatedUser.email || "",
        mobile: updatedUser.mobile || "",
      });

      setProfileMessage("Profile updated successfully.");
      setShowEditProfile(false);
    } catch (error) {
      console.error("Update Profile Error:", error);

      setProfileError(
        "Unable to connect to the server. Please make sure Flask is running."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  // Cancel profile editing.
  const handleCancelEdit = () => {
    setShowEditProfile(false);
    setProfileMessage("");
    setProfileError("");

    setEditForm({
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
    });
  };

  // Refresh saved schemes.
  const handleSavedSchemes = () => {
    const saved = readLocalStorage("savedSchemes");

    setSavedSchemes(Array.isArray(saved) ? saved : []);
    setShowSaved(true);
    setShowDownloads(false);
    setShowEditProfile(false);
  };

  // Refresh downloaded schemes.
  const handleDownloads = () => {
    const downloaded = readLocalStorage("downloadedSchemes");

    setDownloadedSchemes(
      Array.isArray(downloaded) ? downloaded : []
    );

    setShowDownloads(true);
    setShowSaved(false);
    setShowEditProfile(false);
  };

  // Remove a saved scheme.
  const handleRemoveSaved = (schemeToRemove) => {
    const getSchemeId = (scheme) =>
      String(
        scheme.id ??
          scheme.scheme_id ??
          scheme.scheme_name ??
          scheme.name ??
          ""
      );

    const schemeId = getSchemeId(schemeToRemove);

    const updated = savedSchemes.filter(
      (scheme) => getSchemeId(scheme) !== schemeId
    );

    localStorage.setItem("savedSchemes", JSON.stringify(updated));
    setSavedSchemes(updated);
  };

  // Log out.
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Return to the main profile.
  const handleBackToProfile = () => {
    setShowSaved(false);
    setShowDownloads(false);
    setShowEditProfile(false);

    setRecentSchemes(
      readLocalStorage("recentSchemes").slice(0, 10)
    );
  };

  // Open scheme details.
  const openSchemeDetails = (scheme) => {
    navigate("/scheme-details", {
      state: { scheme },
    });
  };

  // Render a scheme name safely.
  const getSchemeName = (scheme) =>
    scheme.scheme_name || scheme.name || "Government Scheme";

  const getSchemeKey = (scheme, index) =>
    scheme.id || scheme.scheme_id || getSchemeName(scheme) + index;

  return (
    <>
      <Navbar />

      <div className="profile-page">
        <div className="profile-container">

          {/* EDIT PROFILE */}
          {showEditProfile && (
            <div className="edit-profile-page">
              <button
                onClick={handleCancelEdit}
                className="edit-back-btn"
              >
                <FaArrowLeft />
                <span>Back to Profile</span>
              </button>

              <div className="edit-profile-card">
                <div className="edit-profile-header">
                  <div className="edit-profile-icon">
                    <FaEdit />
                  </div>

                  <div>
                    <h2>Edit Profile</h2>
                    <p>Update your personal information</p>
                  </div>
                </div>

                <form
                  onSubmit={handleSaveProfile}
                  className="edit-profile-form"
                >
                  {profileError && (
                    <div className="profile-error-message">
                      {profileError}
                    </div>
                  )}

                  {profileMessage && (
                    <div className="profile-success-message">
                      {profileMessage}
                    </div>
                  )}

                  <div className="edit-form-group">
                    <label>Name</label>

                    <div className="edit-input-box">
                      <FaUserCircle />

                      <input
                        type="text"
                        name="name"
                        value={editForm.name}
                        onChange={handleInputChange}
                        placeholder="Enter your name"
                      />
                    </div>
                  </div>

                  <div className="edit-form-group">
                    <label>Email Address</label>

                    <div className="edit-input-box">
                      <FaEnvelope />

                      <input
                        type="email"
                        name="email"
                        value={editForm.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="edit-form-group">
                    <label>Mobile Number</label>

                    <div className="edit-input-box">
                      <FaPhoneAlt />

                      <input
                        type="tel"
                        name="mobile"
                        value={editForm.mobile}
                        onChange={handleInputChange}
                        placeholder="Enter your mobile number"
                      />
                    </div>
                  </div>

                  <div className="edit-profile-actions">
                    <button
                      type="submit"
                      className="edit-save-btn"
                      disabled={savingProfile}
                    >
                      <FaSave />
                      {savingProfile ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="edit-cancel-btn"
                    >
                      <FaTimes /> Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* MAIN PROFILE */}
          {!showSaved &&
            !showDownloads &&
            !showEditProfile && (
              <>
                <div className="profile-header">
                  <div className="profile-avatar">
                    <FaUserCircle size={66} />
                  </div>

                  <div className="profile-user">
                    <h2>{user?.name || "User"}</h2>

                    <div className="profile-contact">
                      <FaEnvelope />
                      <span>
                        {user?.email || "Email not available"}
                      </span>
                    </div>

                    <div className="profile-contact">
                      <FaPhoneAlt />
                      <span>
                        {user?.mobile || "Mobile number not available"}
                      </span>
                    </div>
                  </div>

                  <button
                    className="edit-profile-btn"
                    onClick={handleEditProfile}
                  >
                    <FaEdit /> Edit Profile
                  </button>
                </div>

                {/* QUICK ACTIONS */}
                <div className="profile-card">
                  <h3>Quick Actions</h3>

                  <div className="action-grid">
                    <div
                      className="action-card"
                      onClick={handleDownloads}
                      style={{ cursor: "pointer" }}
                    >
                      <FaDownload className="action-icon download-icon" />
                      <h4>Downloads</h4>
                      <p>
                        {downloadedSchemes.length} Downloaded PDFs
                      </p>
                    </div>

                    <div
                      className="action-card"
                      onClick={handleSavedSchemes}
                      style={{ cursor: "pointer" }}
                    >
                      <FaBookmark className="action-icon saved-icon" />
                      <h4>Saved Schemes</h4>
                      <p>
                        {savedSchemes.length} Saved Schemes
                      </p>
                    </div>
                  </div>
                </div>

                {/* RECENTLY VIEWED SCHEMES */}
                <div className="profile-card">
                  <h3>Recently Viewed Schemes</h3>

                  {recentSchemes.length === 0 ? (
                    <div className="no-recent">
                      <p>No recently viewed schemes.</p>
                    </div>
                  ) : (
                    <div className="recent-list">
                      {recentSchemes.slice(0, 10).map(
                        (scheme, index) => (
                          <div
                            className="recent-item"
                            key={getSchemeKey(scheme, index)}
                          >
                            <div>
                              <h4>{getSchemeName(scheme)}</h4>
                              <p>
                                {scheme.category ||
                                  "Government Scheme"}
                              </p>
                            </div>

                            <button
                              onClick={() =>
                                openSchemeDetails(scheme)
                              }
                              className="bg-[#0B3C91] hover:bg-blue-800 text-white px-6 py-3 rounded-full transition"
                            >
                              View Details
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </>
            )}

          {/* SAVED SCHEMES */}
          {showSaved && (
            <div className="profile-card">
              <button
                onClick={handleBackToProfile}
                className="flex items-center gap-2 text-[#0B3C91] font-semibold mb-6"
              >
                <FaArrowLeft /> Back to Profile
              </button>

              <div className="flex items-center gap-3 mb-6">
                <FaBookmark className="text-blue-600 text-2xl" />
                <h2 className="text-2xl font-bold">
                  Saved Schemes
                </h2>
              </div>

              {savedSchemes.length === 0 ? (
                <div className="no-recent">
                  <FaBookmark
                    className="mx-auto text-gray-400 mb-3"
                    size={40}
                  />
                  <p>You have not saved any schemes yet.</p>

                  <button
                    onClick={() => navigate("/schemes")}
                    className="mt-4 bg-[#0B3C91] text-white px-6 py-3 rounded-full"
                  >
                    Browse Schemes
                  </button>
                </div>
              ) : (
                <div className="recent-list">
                  {savedSchemes.map((scheme, index) => (
                    <div
                      className="recent-item"
                      key={getSchemeKey(scheme, index)}
                    >
                      <div>
                        <h4>{getSchemeName(scheme)}</h4>
                        <p>
                          {scheme.category || "Government Scheme"}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            openSchemeDetails(scheme)
                          }
                          className="bg-[#0B3C91] hover:bg-blue-800 text-white px-5 py-3 rounded-full transition"
                        >
                          View Details
                        </button>

                        <button
                          onClick={() => handleRemoveSaved(scheme)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-full transition"
                          title="Remove saved scheme"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* DOWNLOADED SCHEMES */}
          {showDownloads && (
            <div className="profile-card">
              <button
                onClick={handleBackToProfile}
                className="flex items-center gap-2 text-[#0B3C91] font-semibold mb-6"
              >
                <FaArrowLeft /> Back to Profile
              </button>

              <div className="flex items-center gap-3 mb-6">
                <FaDownload className="text-green-600 text-2xl" />
                <h2 className="text-2xl font-bold">
                  Downloaded PDFs
                </h2>
              </div>

              {downloadedSchemes.length === 0 ? (
                <div className="no-recent">
                  <FaDownload
                    className="mx-auto text-gray-400 mb-3"
                    size={40}
                  />
                  <p>You have not downloaded any PDFs yet.</p>
                </div>
              ) : (
                <div className="recent-list">
                  {downloadedSchemes.map((scheme, index) => (
                    <div
                      className="recent-item"
                      key={getSchemeKey(scheme, index)}
                    >
                      <div>
                        <h4>{getSchemeName(scheme)}</h4>
                        <p>
                          {scheme.category || "Government Scheme"}
                        </p>

                        {scheme.downloadedAt && (
                          <small className="text-gray-500">
                            Downloaded:{" "}
                            {new Date(
                              scheme.downloadedAt
                            ).toLocaleString()}
                          </small>
                        )}
                      </div>

                      <button
                        onClick={() => openSchemeDetails(scheme)}
                        className="bg-[#0B3C91] hover:bg-blue-800 text-white px-5 py-3 rounded-full transition"
                      >
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* LOGOUT */}
          {!showSaved &&
            !showDownloads &&
            !showEditProfile && (
              <div className="logout-section">
                <button
                  className="logout-btn"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            )}
        </div>
      </div>
    </>
  );
}
