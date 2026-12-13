import React from "react";
import {
  FaRobot,
  FaSearch,
  FaShieldAlt,
  FaLanguage,
  FaUniversity,
  FaCheckCircle,
} from "react-icons/fa";

export default function WhyChoose() {

  const features = [
    {
      icon: <FaRobot />,
      title: "Smart Recommendations",
      desc: "Get schemes based on your personal profile."
    },
    {
      icon: <FaSearch />,
      title: "Easy Search",
      desc: "Quickly search schemes using keywords and filters."
    },
    {
      icon: <FaLanguage />,
      title: "Multi-language",
      desc: "Use the platform in English, Hindi and Marathi."
    },
    {
      icon: <FaUniversity />,
      title: "Central + State Schemes",
      desc: "Access schemes from both Central and State Governments."
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Platform",
      desc: "Your information stays safe and protected."
    },
    {
      icon: <FaCheckCircle />,
      title: "Simple Eligibility",
      desc: "Check your eligibility within a few clicks."
    }
  ];

  return (
    <section className="bg-slate-50 py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold text-[#0B3C91]">
            Why Choose SchemeMate?
          </h2>

          <p className="text-gray-600 mt-3">
            Everything you need to discover government schemes in one place.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl text-[#0B3C91] mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-[#0B3C91]">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}