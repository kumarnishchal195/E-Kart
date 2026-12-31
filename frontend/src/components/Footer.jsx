import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaTwitterSquare, FaPinterest } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap md:flex-nowrap md:justify-between gap-8">

        {/* Info */}
        <div className="md:w-1/4">
          <Link to="/">
            <img src="/Ekart.png" alt="Ekart Logo" className="w-32" />
          </Link>
          <p className="mt-2 text-sm">
            Powering Your World with the best in Electronics.
          </p>
          <p className="mt-2 text-sm">
            123 Electronics St, Style City, NY 1001
          </p>
          <p className="text-sm">Email: support@Zaptro.com</p>
          <p className="text-sm">Phone: (123) 456-7890</p>
        </div>

        {/* Customer Service */}
        <div className="md:w-1/4">
          <h3 className="text-xl font-semibold mb-2">Customer Service</h3>
          <ul className="text-sm space-y-2">
            <li>Contact Us</li>
            <li>Shipping & Returns</li>
            <li>FAQs</li>
            <li>Order Tracking</li>
            <li>Size Guide</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="md:w-1/4">
          <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
          <div className="flex space-x-4 text-2xl mt-2">
            <FaFacebook />
            <FaInstagram />
            <FaTwitterSquare />
            <FaPinterest />
          </div>
        </div>

        {/* Newsletter */}
        <div className="md:w-1/4">
          <h3 className="text-xl font-semibold mb-2">Stay in the Loop</h3>
          <p className="text-sm">
            Subscribe to get special offers, free giveaways, and more
          </p>
          <form className="mt-4 flex">
            <input
              type="email"
              placeholder="Your Email Address"
              className="w-full p-2 rounded-l-md bg-white text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-pink-600 text-white px-4 rounded-r-md hover:bg-red-700"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-pink-600">Ekart</span>. All rights reserved
        </p>
      </div>
    </footer>
  )
}

export default Footer
