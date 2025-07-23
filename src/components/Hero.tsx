"use client"

import type React from "react"
import { ChevronDown, Linkedin, Mail, MapPin } from "lucide-react"

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fillRule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fillOpacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse"></div>
      </div>
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-purple-400 rounded-full animate-bounce opacity-70"></div>
        <div
          className="absolute top-1/3 right-1/3 w-3 h-3 bg-pink-400 rounded-full animate-bounce opacity-60"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/3 w-5 h-5 bg-purple-300 rounded-full animate-bounce opacity-50"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="transform transition-all duration-1000 ease-out">
          {/* Added mt-16 to push the name down */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight mt-16">

            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Aanchal Yogi
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-8">Video Content Creator</h2>
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Storytelling through visuals | Creating impact through reels, edits, and scripts
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-400 mb-8">
            <MapPin className="w-5 h-5" />
            <span>Imadol, Lalitpur</span>
          </div>
          {/* Social Links - Reduced padding from p-4 to p-3.5 for a slightly smaller, more refined look */}
          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://www.linkedin.com/in/aanchal-yogi-14156732a/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-blue-600 p-3.5 rounded-full transition-all duration-300 transform hover:scale-110 group"
            >
              <Linkedin className="w-6 h-6 text-gray-300 group-hover:text-white" />
            </a>
            <a
              href="mailto:yogiaanchal5@gmail.com"
              className="bg-gray-800 hover:bg-red-600 p-3.5 rounded-full transition-all duration-300 transform hover:scale-110 group"
            >
              <Mail className="w-6 h-6 text-gray-300 group-hover:text-white" />
            </a>
          </div>
          <button
            onClick={scrollToAbout}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2 mx-auto"
          >
            Explore My Work
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
