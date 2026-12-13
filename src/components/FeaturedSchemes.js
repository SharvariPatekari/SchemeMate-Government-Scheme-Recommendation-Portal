

import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaSeedling,
  FaHeartbeat,
  FaFemale,
  FaHardHat,
  FaUsers,
  FaLeaf,
} from "react-icons/fa";

export default function FeaturedSchemes() {
  const navigate = useNavigate();

  const schemes = [
    {
      icon: <FaHeartbeat />,
      title: "Mahatma Jyotirao Phule Jan Arogya Yojana",
      category: "Health",
      desc: "Provides cashless healthcare services to eligible beneficiaries.",
    },
    {
      icon: <FaFemale />,
      title: "Mukhyamantri – Majhi Ladki Bahin Yojana",
      category: "Women & Girls",
      desc: "Provides financial assistance to eligible women in Maharashtra.",
    },
    {
      icon: <FaSeedling />,
      title: "Namo Shetkari Mahasanman Nidhi Yojana",
      category: "Farmers & Agriculture",
      desc: "Provides financial assistance to eligible farmers.",
    },
    {
      icon: <FaHardHat />,
      title: "Aam Aadmi Bima Yojana (Maharashtra)",
      category: "Social Welfare",
      desc: "Provides financial support and social security to eligible workers.",
    },
    {
      icon: <FaUsers />,
      title: "Sanjay Gandhi Niradhar Grant Scheme",
      category: "Social Welfare",
      desc: "Provides financial assistance to vulnerable and eligible citizens.",
    },
    {
      icon: <FaLeaf />,
      title: "Nanaji Deshmukh Krishi Sanjivani Prakalp",
      category: "Farmers & Agriculture",
      desc: "Supports farmers and promotes sustainable agricultural development.",
    },
  ];

  // ------------------------------------------
  // VIEW DETAILS
  // ------------------------------------------
  const handleViewDetails = (scheme) => {
    navigate("/search", {
      state: {
        query: scheme.title,
      },
    });
  };

  // ------------------------------------------
  // VIEW ALL SCHEMES
  // ------------------------------------------
  const handleViewAllSchemes = () => {
    navigate("/search", {
      state: {
        showAll: true,
      },
    });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADING */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-[#0B3C91]">
            Featured Government Schemes
          </h2>

          <p className="text-gray-600 mt-3">
            Important schemes from the Maharashtra Government
          </p>
        </div>

        {/* FEATURED SCHEME CARDS */}
        <div className="grid md:grid-cols-3 gap-8">

          {schemes.map((item, index) => (
            <div
              key={index}
              onClick={() => handleViewDetails(item)}
              className="
                bg-white
                rounded-3xl
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-300
                p-8
                hover:-translate-y-2
                flex
                flex-col
                cursor-pointer
                border
                border-gray-100
              "
            >

              {/* ICON */}
              <div
                className="
                  w-16
                  h-16
                  rounded-full
                  bg-blue-100
                  text-[#0B3C91]
                  flex
                  items-center
                  justify-center
                  text-3xl
                  mb-6
                "
              >
                {item.icon}
              </div>

              {/* CATEGORY */}
              <div>
                <span
                  className="
                    bg-blue-50
                    text-[#0B3C91]
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-medium
                  "
                >
                  {item.category}
                </span>
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-bold mt-5 text-gray-800">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-600 mt-3 leading-relaxed">
                {item.desc}
              </p>

              {/* VIEW DETAILS */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewDetails(item);
                }}
                className="
                  mt-6
                  bg-[#0B3C91]
                  hover:bg-blue-800
                  text-white
                  px-5
                  py-2
                  rounded-full
                  font-semibold
                  transition
                  w-fit
                "
              >
                View Details →
              </button>

            </div>
          ))}

        </div>

        {/* VIEW ALL */}
        <div className="text-center mt-12">

          <button
            onClick={handleViewAllSchemes}
            className="
              bg-[#0B3C91]
              hover:bg-blue-800
              text-white
              px-8
              py-3
              rounded-full
              font-semibold
              transition-all
              duration-300
              shadow-md
              hover:scale-105
            "
          >
            View All Schemes →
          </button>

        </div>

      </div>
    </section>
  );
}