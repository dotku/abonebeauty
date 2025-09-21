"use client";

import Link from "next/link";
import { useState } from "react";

export default function BeautyNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navigationItems = [
    {
      id: "new",
      label: "What's New",
      href: "/new",
      badge: "Hot",
      megaMenu: {
        sections: [
          {
            title: "New Arrivals",
            items: [
              { name: "Just Dropped", href: "/new/just-dropped" },
              { name: "Trending Now", href: "/new/trending" },
              { name: "Limited Edition", href: "/new/limited" },
              { name: "Exclusive Launches", href: "/new/exclusive" }
            ]
          },
          {
            title: "Categories",
            items: [
              { name: "New Makeup", href: "/new/makeup" },
              { name: "New Skincare", href: "/new/skincare" },
              { name: "New Fragrance", href: "/new/fragrance" },
              { name: "New Hair", href: "/new/hair" }
            ]
          }
        ]
      }
    },
    {
      id: "makeup",
      label: "Makeup",
      href: "/makeup",
      megaMenu: {
        sections: [
          {
            title: "Face",
            items: [
              { name: "Foundation", href: "/makeup/foundation" },
              { name: "Concealer", href: "/makeup/concealer" },
              { name: "Powder", href: "/makeup/powder" },
              { name: "Blush", href: "/makeup/blush" },
              { name: "Bronzer", href: "/makeup/bronzer" },
              { name: "Highlighter", href: "/makeup/highlighter" }
            ]
          },
          {
            title: "Eyes",
            items: [
              { name: "Eyeshadow", href: "/makeup/eyeshadow" },
              { name: "Mascara", href: "/makeup/mascara" },
              { name: "Eyeliner", href: "/makeup/eyeliner" },
              { name: "Eyebrows", href: "/makeup/eyebrows" },
              { name: "Eye Primer", href: "/makeup/eye-primer" }
            ]
          },
          {
            title: "Lips",
            items: [
              { name: "Lipstick", href: "/makeup/lipstick" },
              { name: "Lip Gloss", href: "/makeup/lip-gloss" },
              { name: "Lip Liner", href: "/makeup/lip-liner" },
              { name: "Lip Balm", href: "/makeup/lip-balm" },
              { name: "Liquid Lipstick", href: "/makeup/liquid-lipstick" }
            ]
          },
          {
            title: "Tools & Brushes",
            items: [
              { name: "Face Brushes", href: "/makeup/face-brushes" },
              { name: "Eye Brushes", href: "/makeup/eye-brushes" },
              { name: "Sponges", href: "/makeup/sponges" },
              { name: "Brush Sets", href: "/makeup/brush-sets" }
            ]
          }
        ]
      }
    },
    {
      id: "skincare",
      label: "Skincare",
      href: "/skincare",
      megaMenu: {
        sections: [
          {
            title: "By Concern",
            items: [
              { name: "Anti-Aging", href: "/skincare/anti-aging" },
              { name: "Acne", href: "/skincare/acne" },
              { name: "Dark Spots", href: "/skincare/dark-spots" },
              { name: "Dryness", href: "/skincare/dryness" },
              { name: "Sensitivity", href: "/skincare/sensitivity" }
            ]
          },
          {
            title: "By Product Type",
            items: [
              { name: "Cleansers", href: "/skincare/cleansers" },
              { name: "Moisturizers", href: "/skincare/moisturizers" },
              { name: "Serums", href: "/skincare/serums" },
              { name: "Sunscreen", href: "/skincare/sunscreen" },
              { name: "Masks", href: "/skincare/masks" }
            ]
          },
          {
            title: "Trending Ingredients",
            items: [
              { name: "Retinol", href: "/skincare/retinol" },
              { name: "Vitamin C", href: "/skincare/vitamin-c" },
              { name: "Hyaluronic Acid", href: "/skincare/hyaluronic-acid" },
              { name: "Niacinamide", href: "/skincare/niacinamide" }
            ]
          }
        ]
      }
    },
    {
      id: "fragrance",
      label: "Fragrance",
      href: "/fragrance",
      megaMenu: {
        sections: [
          {
            title: "For Her",
            items: [
              { name: "Floral", href: "/fragrance/floral" },
              { name: "Fresh", href: "/fragrance/fresh" },
              { name: "Sweet", href: "/fragrance/sweet" },
              { name: "Woody", href: "/fragrance/woody" }
            ]
          },
          {
            title: "For Him",
            items: [
              { name: "Fresh & Clean", href: "/fragrance/fresh-clean" },
              { name: "Woody & Warm", href: "/fragrance/woody-warm" },
              { name: "Citrus", href: "/fragrance/citrus" },
              { name: "Spicy", href: "/fragrance/spicy" }
            ]
          },
          {
            title: "Unisex",
            items: [
              { name: "Fresh", href: "/fragrance/unisex-fresh" },
              { name: "Woody", href: "/fragrance/unisex-woody" },
              { name: "Citrus", href: "/fragrance/unisex-citrus" }
            ]
          }
        ]
      }
    },
    {
      id: "brands",
      label: "Brands",
      href: "/brands"
    },
    {
      id: "sale",
      label: "Sale",
      href: "/sale",
      special: true
    }
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white py-2 px-6">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center space-x-6">
            <span>🎁 Beauty Insider Sale: Up to 50% Off</span>
            <span className="hidden md:inline">✨ Free shipping $35+</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/stores" className="hover:underline">Find a Store</Link>
            <span>|</span>
            <Link href="/help" className="hover:underline">Customer Service</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold text-xl">✨</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  LUXE
                </span>
                <span className="text-xs text-gray-500 -mt-1 tracking-wider">B E A U T Y</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <div
                  key={item.id}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-1 font-medium transition-colors ${
                      item.special
                        ? 'text-red-600 hover:text-red-700'
                        : 'text-gray-700 hover:text-pink-600'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        {item.badge}
                      </span>
                    )}
                    {item.megaMenu && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {/* Mega Menu */}
                  {item.megaMenu && activeDropdown === item.id && (
                    <div className="absolute top-full left-0 w-screen max-w-4xl bg-white shadow-2xl border border-gray-100 rounded-2xl mt-2 z-50">
                      <div className="p-8">
                        <div className="grid grid-cols-4 gap-8">
                          {item.megaMenu.sections.map((section, index) => (
                            <div key={index}>
                              <h3 className="font-bold text-gray-900 mb-4 text-lg">{section.title}</h3>
                              <ul className="space-y-3">
                                {section.items.map((subItem, subIndex) => (
                                  <li key={subIndex}>
                                    <Link
                                      href={subItem.href}
                                      className="text-gray-600 hover:text-pink-600 transition-colors"
                                    >
                                      {subItem.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for products, brands, or categories..."
                  className="w-full px-4 py-3 pl-12 pr-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors"
                />
                <svg
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              {/* Search Toggle (Mobile) */}
              <button
                className="md:hidden p-2 text-gray-600 hover:text-pink-600 transition-colors"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Virtual Try-On */}
              <Link href="/virtual-try-on" className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 px-4 py-2 rounded-full hover:from-pink-200 hover:to-purple-200 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span className="text-sm font-medium">Try On</span>
              </Link>

              {/* Account */}
              <Link href="/account" className="hidden md:flex p-2 text-gray-600 hover:text-pink-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              {/* Wishlist */}
              <button className="relative p-2 text-gray-600 hover:text-pink-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>

              {/* Shopping Cart */}
              <button className="relative p-2 text-gray-600 hover:text-pink-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  2
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 text-gray-600 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          {isSearchOpen && (
            <div className="md:hidden mt-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products, brands..."
                  className="w-full px-4 py-3 pl-12 pr-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
                <svg
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          )}
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="container mx-auto px-6 py-4">
              <div className="space-y-4">
                {navigationItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`block py-2 font-medium transition-colors ${
                      item.special
                        ? 'text-red-600 hover:text-red-700'
                        : 'text-gray-700 hover:text-pink-600'
                    }`}
                  >
                    {item.label}
                    {item.badge && (
                      <span className="ml-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}

                <div className="pt-4 border-t border-gray-200">
                  <Link href="/account" className="block py-2 text-gray-700 hover:text-pink-600 transition-colors">
                    My Account
                  </Link>
                  <Link href="/virtual-try-on" className="block py-2 text-gray-700 hover:text-pink-600 transition-colors">
                    Virtual Try-On
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}