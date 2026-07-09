import Image from "next/image";
import Link from "next/link";
import React from "react";
import JoinClubButton from "./JoinClubButton";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-6">
      <div className="mx-auto px-5 sm:px-10 md:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="flex flex-col space-y-4">
            <Image
              src="/247techspywarelandscape.png"
              alt="footer logo"
              width={200}
              height={60}
              className="brightness-0 invert"
            />
            <p className="text-sm text-gray-300 leading-relaxed">
              247TechSpyware, under TORTH ENTERPRISE LLC, is a media company built to keep people informed about what matters in tech.
            </p>
          </div>

          {/* Email Newsletter */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-bold uppercase">Email Newsletter</h3>
            <p className="text-sm text-gray-300">
              Join our email list to receive the latest about the tech market directly in your inbox.
            </p>
            <div className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter Email..."
                className="px-4 py-2 bg-white text-black outline-none"
              />
              <button className="bg-primary hover:bg-secondary hover:text-primary text-white px-4 py-2 font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Site Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-bold uppercase">Site Links</h3>
            <nav className="flex flex-col space-y-4">
              <Link
                href="/privacy-policy"
                className="text-gray-300 hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/about"
                className="text-gray-300 hover:text-primary transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="text-gray-300 hover:text-primary transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Join Our Club */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-bold uppercase">Join Our Club</h3>
            <p className="text-sm text-gray-300">
              We have created a community and tech savy people via WhatsApp. Send us an email at 247techspyware@torthent.com to join.
            </p>
            <JoinClubButton />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto px-5 sm:px-10 md:px-10">
        <div className="flex items-center justify-center py-4 bg-[#2a2a2a]">
          <p className="text-center text-sm text-gray-400">
            © 2023 - 2025. TORTH ENTERPRISE. All Right Reserved. 
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
