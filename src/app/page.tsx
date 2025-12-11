'use client';

import React, { useState } from 'react';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAboutClick = () => {
    window.location.href = '/about';
    setIsMobileMenuOpen(false);
  };

  const handleToolsClick = () => {
    window.location.href = '/tools';
    setIsMobileMenuOpen(false);
  };

  const handleSearchClick = () => {
    setIsMobileMenuOpen(false);
    window.location.href = '/search';
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const handleMobileNavClick = (path: string) => {
    setIsMobileMenuOpen(false);
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-sm">RE</span>
              </div>
              <span className="font-semibold text-lg hidden sm:inline-block">
                Readiness Eritrea
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {[
                'About Readiness Eritrea',
                'Tools & Guidance',
                'Results',
                'Success Stories',
                'Policy',
              ].map((item, index) => (
                <button
                  key={`${item}-${index}`}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                  onClick={() => {
                    if (item === 'About Readiness Eritrea') {
                      handleAboutClick();
                    } else if (item === 'Tools & Guidance') {
                      handleToolsClick();
                    }
                  }}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden inline-flex items-center justify-center rounded-md text-sm font-medium h-9 w-9 hover:bg-accent"
              onClick={toggleMobileMenu}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="absolute top-16 left-0 right-0 bg-white border-b shadow-lg">
                <div className="container mx-auto px-4 py-4">
                  <nav className="flex flex-col space-y-2">
                    {[
                      'About Readiness Eritrea',
                      'Tools & Guidance',
                      'Results',
                      'Success Stories',
                      'Policy',
                    ].map((item, index) => (
                      <button
                        key={`${item}-${index}`}
                        className="text-left w-full px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
                        onClick={() =>
                          handleMobileNavClick(
                            item === 'About Readiness Eritrea'
                              ? '/about'
                              : item === 'Tools & Guidance'
                              ? '/tools'
                              : item === 'Results'
                              ? '/results'
                              : item === 'Success Stories'
                              ? '/stories'
                              : item === 'Policy'
                              ? '/policies'
                              : '/'
                          )
                        }
                      >
                        {item}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
            )}

            {/* Search + EN */}
            <div className="flex items-center space-x-2">
              <button className="inline-flex items-center justify-center rounded-md h-9 px-3 hover:bg-accent">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </button>

              <button className="inline-flex items-center justify-center rounded-md h-9 px-3 hover:bg-accent">
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/eritrea-landscape.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent"></div>
        </div>

        <div className="relative h-full flex items-center justify-center text-center text-white px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              Readiness Eritrea Knowledge Platform
            </h1>

            <p className="text-xl md:text-2xl mb-8 drop-shadow-md max-w-3xl mx-auto">
              Access climate readiness resources, tools, and guidance for Eritrea
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/80"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>

                <input
                  type="text"
                  placeholder="Search resources..."
                  className="w-full pl-12 pr-12 h-14 text-lg bg-white/10 border border-white/20 rounded-lg text-white backdrop-blur-sm placeholder-white/60 focus:outline-none"
                  readOnly
                  onClick={handleSearchClick}
                />

                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                  onClick={handleSearchClick}
                >
                  Search
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {[
                ['150+', 'Resources'],
                ['45', 'Tools'],
                ['28', 'Success Stories'],
                ['12', 'Policy Docs'],
              ].map(([num, label], i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold">{num}</div>
                  <div className="text-sm text-white/80">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Categories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our comprehensive collection of climate readiness resources
              organized by category.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* About */}
            <div
              className="group hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
              onClick={() => handleMobileNavClick('/about')}
            >
              <div className="p-6 border rounded-lg bg-card">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-blue-500 text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                    >
                      <polyline points="22 12 18 12 15 8 12 4"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">About Readiness</h3>
                    <p className="text-sm text-muted-foreground">
                      Learn about our mission and team
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Discover our story
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <polyline points="9 18 15 12 9 12"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Tools */}
            <div
              className="group hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
              onClick={() => handleMobileNavClick('/tools')}
            >
              <div className="p-6 border rounded-lg bg-card">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-green-500 text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                    >
                      <path d="M4 3h16v4H4zM4 10h16v4H4zM4 17h16v4H4z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Tools & Guidance</h3>
                    <p className="text-sm text-muted-foreground">
                      Interactive tools and guidance
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Explore resources</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <polyline points="9 18 15 12 9 12"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Stories */}
            <div
              className="group hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
              onClick={() => handleMobileNavClick('/stories')}
            >
              <div className="p-6 border rounded-lg bg-card">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-orange-500 text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                    >
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Success Stories</h3>
                    <p className="text-sm text-muted-foreground">
                      Real-world impacts
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Read stories</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <polyline points="9 18 15 12 9 12"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Policy */}
            <div
              className="group hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
              onClick={() => handleMobileNavClick('/policies')}
            >
              <div className="p-6 border rounded-lg bg-card">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-red-500 text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-8 w-8"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 22 8"></polyline>
                      <line x1="22" y1="11" x2="14" y2="11"></line>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Policy</h3>
                    <p className="text-sm text-muted-foreground">
                      Documents and frameworks
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Access policies</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <polyline points="9 18 15 12 9 12"></polyline>
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Get Started with Climate Readiness
          </h2>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join our platform to access comprehensive resources, connect with
            experts, and contribute to building a climate-resilient Eritrea.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-600 hover:bg-green-700 text-white rounded-md h-11 px-8">
              Explore Resources
            </button>

            <button className="border rounded-md h-11 px-8 hover:bg-accent">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 border-t">
        <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-green-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">RE</span>
            </div>
            <span className="text-sm text-muted-foreground">
              © 2024 Readiness Eritrea. All rights reserved.
            </span>
          </div>

          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Powered by Climate Technology Centre</span>
            <span>v1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
