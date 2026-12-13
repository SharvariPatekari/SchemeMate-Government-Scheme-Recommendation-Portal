
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FaGift,
  FaCheckCircle,
  FaFileAlt,
  FaArrowLeft,
  FaExternalLinkAlt,
  FaDownload,
  FaBookmark,
  FaRegBookmark,
  FaExclamationTriangle,
} from "react-icons/fa";

import jsPDF from "jspdf";

const SchemeDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scheme = location.state?.scheme;

  const [isSaved, setIsSaved] = useState(false);

  // REDIRECT IF NO SCHEME IS SELECTED

  useEffect(() => {
    if (!scheme) {
      navigate("/search");
    }
  }, [scheme, navigate]);

  // CHECK SAVED SCHEME

  useEffect(() => {
    if (!scheme) return;

    try {
      const savedSchemes =
        JSON.parse(localStorage.getItem("savedSchemes")) || [];

      setIsSaved(
        savedSchemes.some((item) => item.id === scheme.id)
      );
    } catch (error) {
      console.error("Error checking saved scheme:", error);
    }
  }, [scheme]);

  // SAVE / REMOVE SCHEME

  const handleSave = () => {
    if (!scheme) return;

    try {
      let savedSchemes =
        JSON.parse(localStorage.getItem("savedSchemes")) || [];

      const alreadySaved = savedSchemes.some(
        (item) => item.id === scheme.id
      );

      if (alreadySaved) {
        savedSchemes = savedSchemes.filter(
          (item) => item.id !== scheme.id
        );

        localStorage.setItem(
          "savedSchemes",
          JSON.stringify(savedSchemes)
        );

        setIsSaved(false);
        return;
      }

      const schemeToSave = {
        id: scheme.id,
        scheme_name: scheme.scheme_name,
        scheme_url: scheme.scheme_url,
        description: scheme.description,
        benefits: scheme.benefits,
        eligibility: scheme.eligibility,
        documents_required: scheme.documents_required,
        application_process: scheme.application_process,
        exclusions: scheme.exclusions || "",
        official_apply_link: scheme.official_apply_link || "",
        category: scheme.category || "",
      };

      localStorage.setItem(
        "savedSchemes",
        JSON.stringify([
          schemeToSave,
          ...savedSchemes.filter(
            (item) => item.id !== scheme.id
          ),
        ])
      );

      setIsSaved(true);
    } catch (error) {
      console.error("Error saving scheme:", error);
    }
  };

 
  // RECENTLY VIEWED SCHEMES
  useEffect(() => {
    if (!scheme) return;

    try {
      const storedData = JSON.parse(
        localStorage.getItem("recentSchemes") || "[]"
      );

      const recentlyViewed = Array.isArray(storedData)
        ? storedData
        : [];

      const schemeId = String(
        scheme.id ??
          scheme.scheme_id ??
          scheme.scheme_name ??
          scheme.name ??
          ""
      );

      const schemeToStore = {
        ...scheme,
        scheme_name:
          scheme.scheme_name || scheme.name || "Government Scheme",
        viewedAt: new Date().toISOString(),
      };

      // Remove the existing entry so the latest view moves to the top.
      const filtered = recentlyViewed.filter((item) => {
        const itemId = String(
          item.id ??
            item.scheme_id ??
            item.scheme_name ??
            item.name ??
            ""
        );

        return itemId !== schemeId;
      });

      // Keep only the latest 10 schemes.
      const updatedSchemes = [
        schemeToStore,
        ...filtered,
      ].slice(0, 10);

      // Use the same key as Profile.js.
      localStorage.setItem(
        "recentSchemes",
        JSON.stringify(updatedSchemes)
      );
    } catch (error) {
      console.error(
        "Error saving recently viewed schemes:",
        error
      );
    }
  }, [scheme]);


  // CLEAN TEXT

  const cleanText = (text) => {
    if (!text) return "";

    return String(text)
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .replace(/\*\*/g, "")
      .replace(/\u00A0/g, " ")
      .trim();
  };

  // GET ELIGIBILITY AND DOCUMENT LIST ITEMS

const getListItems = (text) => {
  const cleaned = cleanText(text);

  if (!cleaned) return [];

  return cleaned
    .split(/\n+|;/)
    .map((item) =>
      item
        .replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "")
        .trim()
    )
    .filter(Boolean)
    .flatMap((item) => {
      // Split multiple sentences that are stored in one paragraph.
      return item
        .split(/(?<=[.!?])\s+(?=[A-Z₹])/)
        .map((part) => part.trim())
        .filter(Boolean);
    });
};


  // FORMAT PDF TEXT

  const formatPDFText = (text) => {
    return cleanText(text) || "Not available";
  };

  // APPLICATION PROCESS PARSER

  const getApplicationParts = (text) => {
    const cleaned = cleanText(text);

    if (!cleaned) return [];

    return cleaned
      .split(
        /(?=Step\s*\d+\s*:|(?:^|\n)\s*\d+\s*[.)]\s+|Registration Process\s*:|Application Process\s*:|Check the Status\s*:|NOTE\s*:)/gi
      )
      .map((item) => item.trim())
      .filter(Boolean);
  };

  // DOWNLOAD PDF

  const downloadPDF = () => {
    if (!scheme) return;

    try {
      const doc = new jsPDF();

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      const contentWidth = pageWidth - margin * 2;

      let y = 20;

      const addPageIfNeeded = (heightNeeded = 10) => {
        if (y + heightNeeded > pageHeight - 20) {
          doc.addPage();
          y = 20;
        }
      };

      const addSectionHeading = (heading) => {
        addPageIfNeeded(15);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text(heading, margin, y);

        y += 8;
      };

      const addSectionText = (text) => {
        const formattedText = formatPDFText(text);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);

        formattedText.split(/\n+/).forEach((paragraph) => {
          const lines = doc.splitTextToSize(
            paragraph,
            contentWidth
          );

          lines.forEach((line) => {
            addPageIfNeeded(6);
            doc.text(line, margin, y);
            y += 5;
          });

          y += 2;
        });

        y += 3;
      };

      // TITLE

      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);

      const titleLines = doc.splitTextToSize(
        formatPDFText(scheme.scheme_name),
        contentWidth
      );

      titleLines.forEach((line) => {
        addPageIfNeeded(8);
        doc.text(line, margin, y);
        y += 8;
      });

      y += 5;

      // CATEGORY

      if (scheme.category) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);

        const categoryLines = doc.splitTextToSize(
          `Category: ${formatPDFText(scheme.category)}`,
          contentWidth
        );

        categoryLines.forEach((line) => {
          addPageIfNeeded(6);
          doc.text(line, margin, y);
          y += 5;
        });

        y += 5;
      }

      // SCHEME SECTIONS

      addSectionHeading("About This Scheme");
      addSectionText(scheme.description);

      addSectionHeading("Benefits");
      addSectionText(scheme.benefits);

      addSectionHeading("Eligibility");
      addSectionText(scheme.eligibility);

      addSectionHeading("Required Documents");
      addSectionText(scheme.documents_required);

      addSectionHeading("Application Process");
      addSectionText(scheme.application_process);

      if (scheme.exclusions) {
        addSectionHeading("Exclusions");
        addSectionText(scheme.exclusions);
      }

      if (scheme.official_apply_link) {
        addSectionHeading("Official Application Website");
        addSectionText(scheme.official_apply_link);
      }

      if (scheme.scheme_url) {
        addSectionHeading("Scheme Information Website");
        addSectionText(scheme.scheme_url);
      }

      const fileName = `${(scheme.scheme_name || "Scheme")
        .replace(/[^a-z0-9]/gi, "_")
        .substring(0, 50)}.pdf`;

      doc.save(fileName);
    } catch (error) {
      console.error("PDF download error:", error);
      alert("Unable to download PDF. Please try again.");
    }
  };

  // NO SCHEME

  if (!scheme) {
    return null;
  }

  // REUSABLE LIST SECTION

  const renderList = (title, icon, text) => {
    const items = getListItems(text);

    return (
      <section className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          {icon}
          <h2 className="text-lg font-bold text-gray-800">
            {title}
          </h2>
        </div>

        {items.length > 0 ? (
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 leading-7">
            {items.map((item, index) => (
              <li
                key={index}
                className="pl-1 text-justify break-words"
              >
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-600">
            Information not available.
          </p>
        )}
      </section>
    );
  };

  // PAGE

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 pt-28 pb-8">
        {/* BACK BUTTON */}

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-green-600 mb-5 transition font-medium"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* MAIN CARD */}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          {/* CATEGORY */}

          {scheme.category && (
            <div className="mb-4">
              <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-medium">
                {scheme.category}
              </span>
            </div>
          )}

          {/* TITLE */}

          <h1 className="text-2xl md:text-3xl font-bold text-blue-900 leading-tight mb-8">
            {scheme.scheme_name}
          </h1>

          {/* ABOUT */}

          <section className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <FaFileAlt className="text-blue-600 text-lg" />
              <h2 className="text-lg font-bold text-gray-800">
                About This Scheme
              </h2>
            </div>

            <div className="text-sm text-gray-600 leading-7 whitespace-pre-line text-justify break-words">
              {scheme.description || "Information not available."}
            </div>
          </section>

          {/* BENEFITS */}

          <section className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <FaGift className="text-green-600 text-lg" />
              <h2 className="text-lg font-bold text-gray-800">
                Benefits
              </h2>
            </div>

            <div className="text-sm text-gray-600 leading-7 whitespace-pre-line text-justify break-words">
              {scheme.benefits || "Information not available."}
            </div>
          </section>

          {/* ELIGIBILITY */}

          {renderList(
            "Eligibility",
            <FaCheckCircle className="text-blue-600 text-lg" />,
            scheme.eligibility
          )}

          {/* REQUIRED DOCUMENTS */}

          {renderList(
            "Required Documents",
            <FaFileAlt className="text-orange-500 text-lg" />,
            scheme.documents_required
          )}

         
{/* APPLICATION PROCESS */}

<section className="mb-8">
  <div className="flex items-center gap-3 mb-4">
    <FaExternalLinkAlt className="text-orange-600 text-lg" />
    <h2 className="text-xl font-bold text-gray-800">
      Application Process
    </h2>
  </div>

  <div className="space-y-5 text-justify break-words">
    {!scheme.application_process ? (
      <p className="text-gray-700">
        Information not available.
      </p>
    ) : (
      getApplicationParts(scheme.application_process).map(
        (part, index) => {
          const text = part.trim();

          const headingMatch = text.match(
            /^(Registration Process|Application Process|Check the Status)\s*:\s*([\s\S]*)$/i
          );

          if (headingMatch) {
            return (
              <div key={index}>
                <h3 className="font-bold text-gray-800 mb-3">
                  {headingMatch[1]}:
                </h3>

                {headingMatch[2].trim() && (
                  <p className="text-gray-700 leading-7">
                    {headingMatch[2].trim()}
                  </p>
                )}
              </div>
            );
          }

          const noteMatch = text.match(/^NOTE\s*:\s*([\s\S]*)$/i);

          if (noteMatch) {
            return (
              <div
                key={index}
                className="border-l-4 border-yellow-500 bg-yellow-50 p-4 rounded-r-lg"
              >
                <p className="text-gray-800 leading-7">
                  <strong>NOTE:</strong> {noteMatch[1]}
                </p>
              </div>
            );
          }

          // Match Step 01:, Step 02:, and Step 1:
          const stepMatch = text.match(
            /^(?:\*\*)?(Step\s*0*\d+\s*:)(?:\*\*)?\s*([\s\S]*)$/i
          );

          if (stepMatch) {
            return (
              <div
                key={index}
                className="flex items-start gap-3 border border-gray-200 rounded-lg p-4 bg-gray-50"
              >
                <span className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                  {index + 1}
                </span>

                <p className="text-gray-700 leading-7 pt-1">
                  <strong className="text-gray-900">
                    {stepMatch[1]}
                  </strong>{" "}
                  {stepMatch[2].trim()}
                </p>
              </div>
            );
          }

          // Other headings, such as MAHA DBT or Login and Apply
          if (
            /^(MAHA DBT|Login and Apply)$/i.test(text)
          ) {
            return (
              <h3
                key={index}
                className="font-bold text-blue-800 text-base"
              >
                {text}
              </h3>
            );
          }

          return (
            <p
              key={index}
              className="text-gray-700 leading-7"
            >
              {text}
            </p>
          );
        }
      )
    )}
  </div>
</section>


          {/* EXCLUSIONS */}

          {scheme.exclusions && (
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <FaExclamationTriangle className="text-red-500 text-lg" />
                <h2 className="text-lg font-bold text-gray-800">
                  Exclusions
                </h2>
              </div>

              <div className="text-sm text-gray-600 leading-7 whitespace-pre-line text-justify break-words">
                {scheme.exclusions}
              </div>
            </section>
          )}

          {/* ACTION BUTTONS */}

          <div className="border-t border-gray-200 pt-6 mt-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {/* SAVE */}

              <button
                onClick={handleSave}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition font-semibold text-sm shadow-sm w-full sm:w-auto"
              >
                {isSaved ? (
                  <>
                    <FaBookmark />
                    Saved
                  </>
                ) : (
                  <>
                    <FaRegBookmark />
                    Save Scheme
                  </>
                )}
              </button>

              {/* DOWNLOAD PDF */}

              <button
                onClick={downloadPDF}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition font-semibold text-sm shadow-sm w-full sm:w-auto"
              >
                <FaDownload />
                Download PDF
              </button>

              {/* APPLY */}

              {scheme.official_apply_link && (
                <a
                  href={scheme.official_apply_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition font-semibold text-sm shadow-sm w-full sm:w-auto"
                >
                  Apply on Official Website
                  <FaExternalLinkAlt />
                </a>
              )}
            </div>

            {scheme.official_apply_link && (
              <p className="text-center text-xs text-gray-500 mt-4">
                You will be redirected to the official website
                to complete the application.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchemeDetails;
