import React from "react"; 
import { useNavigate } from "react-router-dom"; 
import { motion } from "framer-motion"; 
 
import Navbar from "../components/Navbar"; 
import Hero from "../components/Hero"; 
import Categories from "../components/Categories"; 
import FeaturedSchemes from "../components/FeaturedSchemes"; 
import WhyChoose from "../components/WhyChoose"; 
import Footer from "../components/Footer"; 
 
import "../styles/style.css"; 
 
export default function Home() { 
  const navigate = useNavigate(); 
 
  return ( 
    <> 
      <Navbar /> 
 
      <main className="bg-slate-50 min-h-screen"> 
 
        {/* HERO */} 
        <Hero /> 
 
        {/* STATS */} 
        <motion.section 
          initial={{ opacity: 0, y: 60 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: .7 }} 
          className="max-w-7xl mx-auto px-6 py-16" 
        > 
 
          <div className="text-center"> 
 
            <button 
              onClick={() => navigate("/find")} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition duration-300 hover:scale-105" 
            > 
              Find Schemes For You → 
            </button> 
 
          </div> 
 
 
 
            
 
        </motion.section> 
 
        {/* Categories */} 
        <Categories /> 
        <FeaturedSchemes /> 
        <WhyChoose /> 
 
        {/* HOW IT WORKS */} 
 
        <section className="max-w-7xl mx-auto px-6 py-20"> 
 
          <div className="text-center"> 
 
            <p className="text-blue-600 font-semibold uppercase tracking-widest"> 
              How It Works 
            </p> 
 
            <h2 className="text-4xl font-bold mt-3"> 
              Find Government Schemes in 3 Easy Steps 
            </h2> 
 
          </div> 
 
          <div className="grid lg:grid-cols-3 gap-10 mt-16"> 
 
            <div className="bg-white rounded-3xl shadow-xl p-8 text-center"> 
 
              <div className="text-6xl"> 
                📝 
              </div> 
 
              <h3 className="text-2xl font-semibold mt-5"> 
                Enter Details 
              </h3> 
 
              <p className="text-gray-500 mt-3"> 
                Fill in your personal details to check eligibility. 
              </p> 
 
            </div> 
 
            <div className="bg-white rounded-3xl shadow-xl p-8 text-center"> 
 
              <div className="text-6xl"> 
                🔍 
              </div> 
 
              <h3 className="text-2xl font-semibold mt-5"> 
                Discover Schemes 
              </h3> 
 
              <p className="text-gray-500 mt-3"> 
                Our system finds the most relevant schemes instantly. 
              </p> 
 
            </div> 
 
            <div className="bg-white rounded-3xl shadow-xl p-8 text-center"> 
 
              <div className="text-6xl"> 
                🚀 
              </div> 
 
              <h3 className="text-2xl font-semibold mt-5"> 
                Apply Easily 
              </h3> 
 
              <p className="text-gray-500 mt-3"> 
                View complete information and apply through the official portal. 
              </p> 
 
            </div> 
 
          </div> 
 
        </section> 
        <Footer /> 
 
      </main> 
 
    </> 
  ); 
}