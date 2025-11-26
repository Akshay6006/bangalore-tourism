import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">
        
        {/* LEFT LOGO */}
        <div className="text-2xl font-bold text-blue-600 flex-shrink-0">
          Bangalore Tourism
        </div>

        {/* Spacer to push nav items right */}
        <div className="flex-1"></div>

        {/* RIGHT MENU */}
        <div className="space-x-6 text-gray-700 font-medium">
          <a href="/" className="hover:text-blue-500">Home</a>
          <a href="/attractions" className="hover:text-blue-500">Attractions</a>
          <a href="/gallery" className="hover:text-blue-500">Gallery</a>
          <a href="/contact" className="hover:text-blue-500">Contact</a>
        </div>
      </div>
    </nav>
  );
}
