"use client";

import React, { useState } from "react";
import { Search, User, LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <header className=" relative shadow-xl bg-gradient-to-br from-slate-50 to-amber-50  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex gap-2 items-center group cursor-pointer">
              <Image src="/logo.png" alt="" width={40} height={30} />
              <div className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-700 text-2xl font-bold">
                Travella
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 group hover:text-orange-600 transition-colors duration-300 font-medium relative overflow-hidden"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 group-hover:w-full transition-all duration-500 ease-out"></span>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-transparent via-orange-300 to-transparent blur-sm transition-opacity duration-500"></span>
            </Link>

            <Link
              href="/whereToGo"
              className="text-gray-700 group hover:text-orange-600 transition-colors duration-300 font-medium relative overflow-hidden"
            >
              Where to Go
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 group-hover:w-full transition-all duration-500 ease-out"></span>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-transparent via-orange-300 to-transparent blur-sm transition-opacity duration-500"></span>
            </Link>

            <Link
              href="/aboutUs"
              className="text-gray-700 group hover:text-orange-600 transition-colors duration-300 font-medium relative overflow-hidden"
            >
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 group-hover:w-full transition-all duration-500 ease-out"></span>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-transparent via-orange-300 to-transparent blur-sm transition-opacity duration-500"></span>
            </Link>
          </nav>

          {/* Search Bar */}
          {false && (
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-orange-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search destinations..."
                  className="block w-full pl-10 pr-3 py-2 border border-orange-200 rounded-lg bg-white text-gray-800 placeholder-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent shadow-sm transition-all duration-300"
                />
              </div>
            </div>
          )}

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {!isLoggedIn ? (
              <>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="text-orange-400 border border-orange-400 rounded-lg hover:border-amber-600 hover:text-orange-600 transition-colors duration-300 font-medium px-4 py-2 cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-medium px-6 py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 bg-gradient-to-r from-orange-100 to-amber-100 hover:from-orange-200 hover:to-amber-200 rounded-full px-3 py-2 transition-all duration-300 border border-orange-200 shadow-sm hover:shadow-md"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center shadow-sm">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm font-medium">
                    Profile
                  </span>
                </button>

                {/* Profile Dropdown */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-orange-200 z-50 overflow-hidden">
                    <div className="py-2">
                      <a
                        href="#"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200"
                      >
                        <User className="w-4 h-4 mr-3" />
                        Profile
                      </a>
                      <button
                        onClick={() => setIsLoggedIn(false)}
                        className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors duration-200"
                      >
                        <LogOut className="w-4 h-4 mr-3" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {isLoggedIn && (
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center shadow-md"
              >
                <User className="w-5 h-5 text-white" />
              </button>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-orange-600 hover:text-orange-700 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-orange-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Mobile Search */}
              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-orange-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search destinations..."
                  className="block w-full pl-10 pr-3 py-2 border border-orange-200 rounded-lg bg-white text-gray-800 placeholder-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              {/* Mobile Navigation */}
              <a
                href="#"
                className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors duration-200"
              >
                Home
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors duration-200"
              >
                Where to Go
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors duration-200"
              >
                About Us
              </a>

              {/* Mobile Auth */}
              {!isLoggedIn ? (
                <div className="pt-4 border-t border-orange-200 space-y-2">
                  <button
                    onClick={() => setIsLoggedIn(true)}
                    className="block w-full text-left px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors duration-200"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setIsLoggedIn(true)}
                    className="block w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-medium px-3 py-2 rounded-lg transition-all duration-300 shadow-md"
                  >
                    Sign Up
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-orange-200">
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="flex items-center w-full px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Profile Dropdown Overlay */}
      {isProfileOpen && isLoggedIn && (
        <div className="md:hidden absolute top-16 right-4 w-48 bg-white rounded-lg shadow-xl border border-orange-200 z-50 overflow-hidden">
          <div className="py-2">
            <a
              href="#"
              className="flex items-center px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200"
            >
              <User className="w-4 h-4 mr-3" />
              Profile
            </a>
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setIsProfileOpen(false);
              }}
              className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors duration-200"
            >
              <LogOut className="w-4 h-4 mr-3" />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
