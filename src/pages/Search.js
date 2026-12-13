
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Search() {
  const navigate = useNavigate();
  const location = useLocation();

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ============================================================
  // GET DATA FROM NAVIGATION STATE
  // ============================================================

  const category = location.state?.category || "";
  const query = location.state?.query || "";
  const showAll = location.state?.showAll || false;
  const existingSchemes = location.state?.schemes || [];

  // ============================================================
  // USE EFFECT
  // ============================================================

  useEffect(() => {
    if (showAll) {
      fetchAllSchemes();
    } else if (category) {
      fetchCategorySchemes();
    } else if (query) {
      fetchSearchSchemes();
    } else {
      setSchemes(existingSchemes);
    }
  }, [showAll, category, query]);

  // ============================================================
  // GET ALL SCHEMES
  // ============================================================

  const fetchAllSchemes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://127.0.0.1:5000/api/all-schemes"
      );

      const data = await response.json();

      console.log("ALL SCHEMES RESPONSE:", data);

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load all schemes"
        );
      }

      setSchemes(data.schemes || []);
    } catch (error) {
      console.error("ALL SCHEMES FETCH ERROR:", error);

      setError(
        "Unable to load schemes. Please make sure the Flask server is running."
      );

      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // CATEGORY SEARCH
  // ============================================================

  const fetchCategorySchemes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://127.0.0.1:5000/api/category-schemes?category=${encodeURIComponent(
          category
        )}`
      );

      const data = await response.json();

      console.log("CATEGORY RESPONSE:", data);

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load category schemes"
        );
      }

      setSchemes(data.schemes || []);
    } catch (error) {
      console.error("CATEGORY FETCH ERROR:", error);

      setError(
        "Unable to load schemes. Please make sure the Flask server is running."
      );

      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // SEARCH BY SCHEME NAME
  // ============================================================

  const fetchSearchSchemes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://127.0.0.1:5000/api/search-schemes?query=${encodeURIComponent(
          query
        )}`
      );

      const data = await response.json();

      console.log("SEARCH RESPONSE:", data);

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to search schemes"
        );
      }

      setSchemes(data.schemes || []);
    } catch (error) {
      console.error("SEARCH FETCH ERROR:", error);

      setError(
        "Unable to search schemes. Please make sure the Flask server is running."
      );

      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // VIEW DETAILS
  // ============================================================

  const handleViewDetails = (scheme) => {
    navigate("/scheme-details", {
      state: {
        scheme: scheme,
      },
    });
  };

  // ============================================================
  // RETRY
  // ============================================================

  const handleRetry = () => {
    if (showAll) {
      fetchAllSchemes();
    } else if (category) {
      fetchCategorySchemes();
    } else if (query) {
      fetchSearchSchemes();
    }
  };

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-6">

          {/* =====================================================
              HEADER
          ===================================================== */}

          <div className="bg-white rounded-2xl shadow p-6 mb-6">

            <h2 className="text-2xl font-bold text-[#0B3C91]">

              {showAll
                ? "All Government Schemes"
                : category
                ? category
                : "Search Results"}

            </h2>

            <p className="text-gray-500 mt-2">

              {showAll
                ? `Showing ${schemes.length} Government Schemes`
                : category
                ? `Government Schemes under ${category}`
                : query
                ? `Results for "${query}"`
                : `Showing ${schemes.length} Government Schemes`}

            </p>

          </div>

          {/* =====================================================
              LOADING
          ===================================================== */}

          {loading && (
            <div className="bg-white rounded-xl shadow p-10 text-center">

              <div className="text-xl font-semibold text-[#0B3C91]">
                Loading schemes...
              </div>

              <p className="text-gray-500 mt-2">
                Please wait while we fetch the schemes.
              </p>

            </div>
          )}

          {/* =====================================================
              ERROR
          ===================================================== */}

          {!loading && error && (
            <div className="bg-white rounded-xl shadow p-10 text-center">

              <h2 className="text-2xl font-bold text-red-600">
                Unable to Load Schemes
              </h2>

              <p className="text-gray-500 mt-2">
                {error}
              </p>

              <button
                onClick={handleRetry}
                className="mt-5 bg-[#0B3C91] hover:bg-blue-800 text-white px-6 py-3 rounded-full transition"
              >
                Try Again
              </button>

            </div>
          )}

          {/* =====================================================
              SCHEMES
          ===================================================== */}

          {!loading && !error && (
            <div className="space-y-5">

              {schemes.length === 0 ? (

                <div className="bg-white rounded-xl shadow p-10 text-center">

                  <h2 className="text-2xl font-bold text-gray-700">
                    No Schemes Found
                  </h2>

                  <p className="text-gray-500 mt-2">

                    {showAll
                      ? "No government schemes are available."
                      : query
                      ? `No scheme found for "${query}".`
                      : category
                      ? `There are currently no schemes available in ${category}.`
                      : "Try searching with a different keyword."}

                  </p>

                </div>

              ) : (

                schemes.map((scheme, index) => (

                  <div
                    key={scheme.id || index}
                    className="bg-white rounded-2xl shadow hover:shadow-xl transition duration-300 p-6 border-l-4 border-[#0B3C91]"
                  >

                    <div className="flex justify-between items-start gap-6">

                      {/* =================================================
                          SCHEME INFORMATION
                      ================================================= */}

                      <div className="flex-1">

                        <h3 className="text-2xl font-bold text-gray-800">
                          {scheme.scheme_name}
                        </h3>

                        <p className="text-gray-600 mt-3 leading-relaxed">

                          {scheme.description
                            ? scheme.description.length > 150
                              ? `${scheme.description.substring(
                                  0,
                                  150
                                )}...`
                              : scheme.description
                            : "No description available."}

                        </p>

                        {/* CATEGORY */}

                        <div className="flex flex-wrap gap-3 mt-4">

                          <span className="bg-blue-100 text-[#0B3C91] px-3 py-1 rounded-full text-sm font-medium">

                            {scheme.category ||
                              "Government Scheme"}

                          </span>

                        </div>

                      </div>

                      {/* =================================================
                          VIEW DETAILS
                      ================================================= */}

                      <button
                        onClick={() =>
                          handleViewDetails(scheme)
                        }
                        className="bg-[#0B3C91] hover:bg-blue-800 text-white px-6 py-3 rounded-full transition whitespace-nowrap"
                      >
                        View Details
                      </button>

                    </div>

                  </div>

                ))

              )}

            </div>
          )}

        </div>
      </div>
    </>
  );
}