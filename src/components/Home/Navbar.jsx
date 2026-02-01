"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/all-projects" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Contact", href: "/contact" },
    // { name: "Resources", href: "/for-developers" },
    // { name: "Thoughts", href: "/thoughts" },
  ];

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-[6px] p-2 pt-4">
        <div className="flex items-center justify-between">
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 max-w-lg mx-auto font-medium p-2 px-6 items-center justify-center rounded-full border">
            {links.map((link, index) => (
              <div key={index}>
                <Link
                  href={link.href}
                  className="hover:text-gray-600 transition-colors"
                >
                  {link.name}
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center justify-end  w-full">
            {/* Contact */}
            <div className="mr-4">
              <Link
                href="/contact"
                className="group flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all"
              >
                <span>Contact</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 transition-transform "
                >
                  <path d="M22 2L11 13" />
                  <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </Link>
            </div>

            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-white flex flex-col"
          >
            <div className="max-w-3xl mx-auto w-full p-2 pt-4 flex justify-end">
              <div className="flex items-center gap-5  p-2">
                <button
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors z-50"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-8 -mt-20">
              {links.map((link, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 + index * 0.1,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-4xl sm:text-5xl md:text-6xl font-medium text-gray-900 hover:text-gray-500 transition-colors tracking-tight"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mt-4"
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3 px-8 py-4 bg-black text-white text-lg font-medium rounded-full hover:bg-gray-900 transition-all"
                >
                  <span>Get in Touch</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform"
                  >
                    <path d="M22 2L11 13" />
                    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </Link>
              </motion.div>
            </div>

            {/* <div className="p-8 text-center">
              <p className="text-gray-400 text-sm">
                © 2024 Portfolio. All rights reserved.
              </p>
            </div> */}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
