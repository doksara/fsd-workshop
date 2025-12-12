import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">ShopVibe</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your one-stop destination for quality products at unbeatable
              prices. We're committed to providing exceptional shopping
              experiences with fast delivery and excellent customer service.
            </p>
            <div className="flex space-x-4">
              <a
                className="text-gray-400 transition-colors hover:text-white"
                href="#"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                className="text-gray-400 transition-colors hover:text-white"
                href="#"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                className="text-gray-400 transition-colors hover:text-white"
                href="#"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                className="text-gray-400 transition-colors hover:text-white"
                href="#"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Electronics
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Sports & Fitness
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Home & Garden
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Sale
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Track Your Order
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Shipping Info
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Size Guide
                </a>
              </li>
              <li>
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="#"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-400" />
                <div className="text-gray-300 text-sm">
                  <p>123 Commerce Street</p>
                  <p>Business District</p>
                  <p>New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-gray-400" />
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="tel:+1-555-123-4567"
                >
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-gray-400" />
                <a
                  className="text-gray-300 text-sm transition-colors hover:text-white"
                  href="mailto:support@shopvibe.com"
                >
                  support@shopvibe.com
                </a>
              </div>
            </div>
            <div className="pt-2">
              <p className="text-gray-400 text-sm">
                Mon - Fri: 9:00 AM - 6:00 PM
              </p>
              <p className="text-gray-400 text-sm">
                Sat - Sun: 10:00 AM - 4:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 border-gray-800 border-t pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 ShopVibe. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center space-x-6 md:justify-end">
              <a
                className="text-gray-400 text-sm transition-colors hover:text-white"
                href="#"
              >
                Privacy Policy
              </a>
              <a
                className="text-gray-400 text-sm transition-colors hover:text-white"
                href="#"
              >
                Terms of Service
              </a>
              <a
                className="text-gray-400 text-sm transition-colors hover:text-white"
                href="#"
              >
                Legal
              </a>
              <a
                className="text-gray-400 text-sm transition-colors hover:text-white"
                href="#"
              >
                Cookie Policy
              </a>
              <a
                className="text-gray-400 text-sm transition-colors hover:text-white"
                href="#"
              >
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
