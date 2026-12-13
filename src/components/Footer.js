import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0B3C91] text-white mt-20">

      <div className="max-w-7xl mx-auto px-8 py-14 grid md:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold">SchemeMate</h2>

          <p className="mt-4 text-blue-100">
            Find and explore Government Schemes easily in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-blue-100">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Categories</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Government Resources
          </h3>

          <ul className="space-y-3 text-blue-100">
            <li>Central Schemes</li>
            <li>State Schemes</li>
            <li>Scholarships</li>
            <li>Farmer Welfare</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Connect With Us
          </h3>

          <p className="text-blue-80">
            Email:schememate.project@gmail.com
          </p>

          <div className="flex gap-4 mt-6 text-2xl">

            <FaFacebookF className="cursor-pointer hover:text-blue-300 transition"/>

            <FaInstagram className="cursor-pointer hover:text-pink-300 transition"/>

            <FaLinkedinIn className="cursor-pointer hover:text-blue-300 transition"/>

            <FaGithub className="cursor-pointer hover:text-gray-300 transition"/>

          </div>

        </div>

      </div>

      <div className="border-t border-blue-700 py-5 text-center text-blue-200">

        © 2026 SchemeMate 

      </div>

    </footer>
  );
}