import React, { useEffect, useState } from "react";
import {
  FaGraduationCap,
  FaBriefcase,
  FaWheelchair,
  FaFemale,
  FaTractor,
  FaUserTie,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  // { "Disability": 11, "Women & Girls": 10, ... } loaded from the database
  const [counts, setCounts] = useState({});

  // The "category" text MUST be exactly the same as the category saved
  // in the maharashtra_schemes table.
  const categories = [
    {
      icon: <FaGraduationCap />,
      title: "Students & Education",
      category: "Students & Education",
    },
    {
      icon: <FaBriefcase />,
      title: "Social Welfare",
      category: "Social Welfare",
    },
    {
      icon: <FaWheelchair />,
      title: "Disability",
      category: "Disability",
    },
    {
      icon: <FaFemale />,
      title: "Women & Girls",
      category: "Women & Girls",
    },
    {
      icon: <FaTractor />,
      title: "Farmers & Agriculture",
      category: "Farmers & Agriculture",
    },
    {
      icon: <FaUserTie />,
      title: "Employment & Skill Development",
      category: "Employment & Skill Development",
    },
  ];

  // =========================================================
  // LOAD SCHEME COUNT FOR EVERY CARD
  // =========================================================

  useEffect(() => {
    const loadCounts = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:5000/api/category-counts"
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setCounts(data.counts || {});
        }
      } catch (error) {
        console.error("Category count error:", error);
      }
    };

    loadCounts();
  }, []);

  // =========================================================
  // CARD TEXT
  // =========================================================

  const getCountText = (category) => {
    const total = counts[category];

    // Count not loaded yet (or server is off)
    if (total === undefined) {
      return "View Schemes";
    }

    return total === 1 ? "1 Scheme" : `${total} Schemes`;
  };

  // =========================================================
  // CARD CLICK -> open the schemes of that category
  // =========================================================

  const handleCategoryClick = (category) => {
    navigate("/search", {
      state: {
        category: category,
      },
    });
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADING */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-[#0B3C91]">
            Browse by Category
          </h2>

          <p className="text-gray-600 mt-3">
            Find Government Schemes according to your needs
          </p>
        </div>

        {/* CATEGORY CARDS */}
        <div className="grid md:grid-cols-3 gap-8">

          {categories.map((item) => (
            <div
              key={item.category}
              role="button"
              tabIndex={0}
              onClick={() => handleCategoryClick(item.category)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCategoryClick(item.category);
                }
              }}
              className="
                group
                bg-white
                rounded-3xl
                shadow-md
                hover:shadow-2xl
                p-8
                text-center
                cursor-pointer
                transition-all
                duration-300
                hover:-translate-y-3
              "
            >

              {/* ICON */}
              <div
                className="
                  text-5xl
                  text-[#0B3C91]
                  group-hover:text-white
                  w-20
                  h-20
                  mx-auto
                  rounded-full
                  bg-blue-50
                  group-hover:bg-[#0B3C91]
                  flex
                  items-center
                  justify-center
                  transition-all
                  duration-300
                "
              >
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold mt-6 text-gray-800">
                {item.title}
              </h3>

              {/* COUNT (from database) */}
              <p className="text-gray-500 mt-2">
                {getCountText(item.category)}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
