import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import pump from '../assets/petrolpump.png';
import fuel from '../assets/fuel.png';
import fdod from '../assets/FDOD.png';



const Home = () => {
  
  return (
    <div className="min-h-screen bg-gray-50">
     
      <div className="relative min-h-screen bg-gray-50 flex items-center justify-center">
  <img src={pump} alt="Pump Background" className="w-full h-auto object-cover" />

  <div className="absolute top-10 left-10 flex flex-col items-start gap-4 p-6 bg-black bg-opacity-40 rounded-lg">
    <img src={fuel} alt="Fuel Icon" className="width-30 h-30 object-contain" />
    
    <div className="space-y-2 text-white">
      <h2 className="text-2xl font-bold tracking-tight">Fuel Type</h2>
      <p className="text-gray-200">View details about this option.</p>
    </div>
    <Link to="/homecomp">
    <button className="bg-[#00aa2e] hover:bg-[#00892c] text-white font-semibold py-2 px-6 rounded transition">
      View Details
    </button>
    </Link>
  </div>
</div>

      <footer className="bg-[#151515] text-gray-300 py-10 px-6 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl"><img src={fdod}/></div>
              <div>
                <h2 className="text-white text-lg font-bold leading-tight uppercase tracking-wider">RefuelNow</h2>
                <p className="text-xs text-gray-400 italic">Fuel delivered straight to your tank, anytime.</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="text-white font-semibold border-b border-gray-800 pb-1 uppercase tracking-wide text-xs">Headquarters</h3>
              <p>RefuelNow Technologies Private Limited</p>
              <p>Tech Park Phase 2, Industrial Area</p>
              <p>palakkad, tamilnadu | Pin: 560001</p>
            </div>

            <div className="space-y-1 text-sm">
              <p className="text-red-400 hover:underline cursor-pointer">📧 support@refuelnow.com</p>
              <p>📞 +91 80 491 2000 (Corporate Office)</p>
              <p>📞 +91 80 491 3000 (24/7 Roadside Emergency)</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-red-500">Our Services</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-red-400 transition-colors">Emergency Fuel Delivery</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Corporate Fleet Fueling</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Construction Site Supply</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-red-500">Compliance</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-red-400 transition-colors">PESO Guidelines</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Safety Protocols</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Driver Code of Conduct</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-red-500">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-red-400 transition-colors">Customer Login Portal</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Driver Partner Portal</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>
      </footer>

    </div>
  )
}


export default Home
