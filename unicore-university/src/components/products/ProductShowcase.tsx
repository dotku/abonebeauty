"use client";

import { useState } from "react";

export default function ProductShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("bestselling");
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: "all", name: "All Products", count: 2847 },
    { id: "bestsellers", name: "Bestsellers", count: 156 },
    { id: "new", name: "New Arrivals", count: 89 },
    { id: "makeup", name: "Makeup", count: 1247 },
    { id: "skincare", name: "Skincare", count: 698 },
    { id: "fragrance", name: "Fragrance", count: 423 },
    { id: "sale", name: "Sale", count: 234 }
  ];

  const products = [
    {
      id: 1,
      name: "Fenty Beauty Gloss Bomb Universal Lip Luminizer",
      brand: "Fenty Beauty",
      price: 19,
      originalPrice: 24,
      rating: 4.8,
      reviews: 15420,
      badge: "Bestseller",
      image: "💄",
      colors: ["#FFB6C1", "#DDA0DD", "#FFD700", "#FF69B4"],
      category: "makeup",
      isVegan: true,
      isCrueltyFree: true,
      description: "Universal lip luminizer that delivers explosive shine in a non-sticky formula."
    },
    {
      id: 2,
      name: "Charlotte Tilbury Magic Cream Moisturizer",
      brand: "Charlotte Tilbury",
      price: 100,
      rating: 4.9,
      reviews: 8932,
      badge: "Luxury",
      image: "✨",
      category: "skincare",
      isVegan: false,
      isCrueltyFree: true,
      description: "Award-winning moisturizer with instant and long-term anti-aging benefits."
    },
    {
      id: 3,
      name: "Rare Beauty Soft Pinch Liquid Blush",
      brand: "Rare Beauty",
      price: 23,
      rating: 4.7,
      reviews: 12458,
      badge: "Trending",
      image: "🌸",
      colors: ["#FF6B6B", "#FF8E8E", "#FFA8A8", "#FFB6B6"],
      category: "makeup",
      isVegan: true,
      isCrueltyFree: true,
      description: "Weightless, long-lasting liquid blush that blends seamlessly."
    },
    {
      id: 4,
      name: "Glow Recipe Watermelon Glow Niacinamide Dew Drops",
      brand: "Glow Recipe",
      price: 38,
      originalPrice: 45,
      rating: 4.6,
      reviews: 9876,
      badge: "Sale",
      image: "🍉",
      category: "skincare",
      isVegan: true,
      isCrueltyFree: true,
      description: "Highlighting serum that delivers an instant glow and hydration."
    },
    {
      id: 5,
      name: "Sol de Janeiro Brazilian Bum Bum Cream",
      brand: "Sol de Janeiro",
      price: 48,
      rating: 4.5,
      reviews: 7654,
      badge: "Cult Favorite",
      image: "🥥",
      category: "skincare",
      isVegan: false,
      isCrueltyFree: true,
      description: "Fast-absorbing body cream with pistachio and salted caramel scent."
    },
    {
      id: 6,
      name: "Drunk Elephant C-Firma Fresh Day Serum",
      brand: "Drunk Elephant",
      price: 78,
      rating: 4.4,
      reviews: 5432,
      badge: "Clean Beauty",
      image: "🟡",
      category: "skincare",
      isVegan: true,
      isCrueltyFree: true,
      description: "Potent vitamin C day serum that firms, brightens, and improves signs of photoaging."
    }
  ];

  const filteredProducts = products.filter(product =>
    selectedCategory === "all" || product.category === selectedCategory ||
    (selectedCategory === "bestsellers" && product.badge === "Bestseller") ||
    (selectedCategory === "new" && product.badge === "New") ||
    (selectedCategory === "sale" && product.originalPrice)
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low": return a.price - b.price;
      case "price-high": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      case "reviews": return b.reviews - a.reviews;
      default: return 0; // bestselling default
    }
  });

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover Your Next
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"> Obsession</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Shop curated collections from the world&apos;s most loved beauty brands
          </p>
        </div>

        {/* Categories & Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8">

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
                <span className="ml-2 text-sm opacity-75">({category.count})</span>
              </button>
            ))}
          </div>

          {/* Sort & Filter Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center space-x-4">
              <span className="text-gray-600 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="bestselling">Best Selling</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                </svg>
                <span>Filters</span>
              </button>

              <span className="text-gray-600">
                Showing {sortedProducts.length} of {products.length} products
              </span>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Under $25</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">$25 - $50</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">$50 - $100</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Over $100</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Skin Type</h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Normal</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Dry</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Oily</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Sensitive</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Values</h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Vegan</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Cruelty-Free</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Clean Beauty</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600">Sustainable</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Rating</h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600 flex items-center">
                        <span className="text-yellow-400">★★★★★</span>
                        <span className="ml-1">5 Stars</span>
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600 flex items-center">
                        <span className="text-yellow-400">★★★★</span>
                        <span className="ml-1">4+ Stars</span>
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="ml-2 text-gray-600 flex items-center">
                        <span className="text-yellow-400">★★★</span>
                        <span className="ml-1">3+ Stars</span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-pink-200 hover:-translate-y-2"
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className={`px-3 py-1.5 text-xs font-bold rounded-full shadow-lg ${
                    product.badge === 'Bestseller' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
                    product.badge === 'Luxury' ? 'bg-gradient-to-r from-purple-400 to-pink-500 text-white' :
                    product.badge === 'Trending' ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white' :
                    product.badge === 'Sale' ? 'bg-gradient-to-r from-red-400 to-rose-500 text-white' :
                    product.badge === 'Clean Beauty' ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white' :
                    'bg-gradient-to-r from-indigo-400 to-purple-500 text-white'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Product Image */}
              <div className="relative p-8 bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="w-full aspect-square bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300 shadow-inner">
                  {product.image}
                </div>

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="p-2 bg-white rounded-full shadow-lg hover:bg-pink-50 hover:text-pink-600 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  <button className="p-2 bg-white rounded-full shadow-lg hover:bg-pink-50 hover:text-pink-600 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Brand & Rating */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                    {product.brand}
                  </span>
                  <div className="flex items-center space-x-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews.toLocaleString()})</span>
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors line-clamp-2">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Color Swatches */}
                {product.colors && (
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-xs text-gray-500 font-medium">Colors:</span>
                    <div className="flex space-x-2">
                      {product.colors.slice(0, 4).map((color, colorIndex) => (
                        <div
                          key={colorIndex}
                          className="w-6 h-6 rounded-full border-2 border-white shadow-md cursor-pointer hover:scale-110 transition-transform ring-2 ring-gray-100"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                      {product.colors.length > 4 && (
                        <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white shadow-md flex items-center justify-center">
                          <span className="text-xs text-gray-600 font-bold">+{product.colors.length - 4}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Values Icons */}
                <div className="flex items-center space-x-2 mb-4">
                  {product.isVegan && (
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                      🌱 Vegan
                    </span>
                  )}
                  {product.isCrueltyFree && (
                    <span className="bg-pink-100 text-pink-800 text-xs font-medium px-2 py-1 rounded-full">
                      🐰 CF
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl font-black text-gray-900">${product.price}</span>
                    {product.originalPrice && (
                      <>
                        <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                        <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded">
                          Save ${product.originalPrice - product.price}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button className="w-full group/btn bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3 rounded-lg font-bold transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/25 hover:-translate-y-1">
                    <span className="flex items-center justify-center space-x-2">
                      <span>Add to Cart</span>
                      <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-xl hover:shadow-pink-500/25 hover:-translate-y-1 transition-all duration-300">
            Load More Products
          </button>
        </div>
      </div>
    </section>
  );
}