"use client";

import { useState } from "react";

export default function BeautyHero() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isVirtualTryOn, setIsVirtualTryOn] = useState(false);

  const categories = [
    { id: "all", name: "All Products", emoji: "✨" },
    { id: "makeup", name: "Makeup", emoji: "💄" },
    { id: "skincare", name: "Skincare", emoji: "🧴" },
    { id: "fragrance", name: "Fragrance", emoji: "🌸" },
    { id: "tools", name: "Tools", emoji: "🖌️" }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Fenty Beauty Gloss Bomb",
      brand: "Fenty Beauty",
      price: 19,
      originalPrice: 24,
      rating: 4.8,
      reviews: 15420,
      badge: "Bestseller",
      image: "💄",
      shades: ["Universal", "Fenty Glow", "Sweet Mouth", "Hot Chocolit"],
      category: "makeup"
    },
    {
      id: 2,
      name: "Charlotte Tilbury Magic Cream",
      brand: "Charlotte Tilbury",
      price: 100,
      rating: 4.9,
      reviews: 8932,
      badge: "Luxury",
      image: "✨",
      category: "skincare"
    },
    {
      id: 3,
      name: "Rare Beauty Blush",
      brand: "Rare Beauty",
      price: 23,
      rating: 4.7,
      reviews: 12458,
      badge: "Trending",
      image: "🌸",
      category: "makeup"
    }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-300/20 to-rose-400/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-gradient-to-br from-violet-300/15 to-pink-400/25 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10">
        {/* Top Promotional Banner */}
        <div className="bg-gradient-to-r from-black to-gray-900 text-white py-3">
          <div className="container mx-auto px-6 text-center">
            <div className="flex items-center justify-center space-x-4 text-sm font-medium">
              <span>🎁 Beauty Insider Sale: Up to 50% Off</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:inline">✨ Free shipping on orders $35+</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:inline">💄 New: Virtual Try-On</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 lg:px-8 py-12">
          {/* Main Hero Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[90vh]">

            {/* Left Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full border border-pink-200">
                <span className="w-3 h-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mr-3 animate-pulse"></span>
                <span className="text-sm font-semibold text-gray-800">🏆 #1 Beauty Destination Worldwide</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="text-gray-900">Beauty</span>
                  <br />
                  <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
                    Without Limits
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-xl">
                  Discover your perfect look with AI-powered recommendations, virtual try-on, and curated collections from 500+ top beauty brands.
                </p>
              </div>

              {/* Category Selector */}
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">What are you looking for?</h3>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg scale-105'
                          : 'bg-white border border-gray-200 text-gray-700 hover:border-pink-300 hover:shadow-md'
                      }`}
                    >
                      <span className="text-2xl mb-2">{category.emoji}</span>
                      <span className="text-xs font-medium text-center">{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setIsVirtualTryOn(!isVirtualTryOn)}
                  className="group bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/25 hover:-translate-y-1"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>{isVirtualTryOn ? 'Exit Virtual Try-On' : 'Try Virtual Makeup'}</span>
                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </span>
                </button>
                <button className="group bg-white/80 backdrop-blur-sm text-gray-900 px-8 py-4 rounded-2xl font-semibold border border-gray-200 hover:border-pink-300 transition-all duration-300 hover:shadow-lg">
                  Shop Best Sellers
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">10M+</div>
                  <div className="text-sm text-gray-600">Beauty Lovers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Premium Brands</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">4.9★</div>
                  <div className="text-sm text-gray-600">App Rating</div>
                </div>
              </div>
            </div>

            {/* Right Content - Product Showcase */}
            <div className="relative">
              {/* Virtual Try-On Overlay */}
              {isVirtualTryOn && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-3xl z-20 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-4xl">📸</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Virtual Try-On Active</h3>
                    <p className="text-gray-300 mb-6">Enable camera to try on makeup virtually</p>
                    <button
                      onClick={() => setIsVirtualTryOn(false)}
                      className="bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}

              {/* Featured Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Main Featured Product */}
                <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-white/20 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {featuredProducts[0].badge}
                    </span>
                    <div className="flex items-center space-x-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({featuredProducts[0].reviews?.toLocaleString()})</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-8 mb-6 aspect-[4/3] flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4">{featuredProducts[0].image}</div>
                      <div className="text-lg font-semibold text-gray-800">Try Me!</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{featuredProducts[0].name}</h3>
                  <p className="text-gray-600 mb-3">{featuredProducts[0].brand}</p>

                  {/* Shade Options */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Available shades:</p>
                    <div className="flex space-x-2">
                      {featuredProducts[0].shades?.map((shade, index) => (
                        <div
                          key={index}
                          className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-pink-500 cursor-pointer transition-colors"
                          style={{
                            background: `linear-gradient(45deg,
                              ${index === 0 ? '#FFB6C1, #DDA0DD' :
                                index === 1 ? '#FFD700, #FFA500' :
                                index === 2 ? '#FF69B4, #FF1493' : '#8B4513, #A0522D'})`
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-900">${featuredProducts[0].price}</span>
                      {featuredProducts[0].originalPrice && (
                        <span className="text-lg text-gray-400 line-through">${featuredProducts[0].originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                    Add to Cart
                  </button>
                </div>

                {/* Secondary Products */}
                {featuredProducts.slice(1).map((product) => (
                  <div key={product.id} className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-6 mb-4 aspect-square flex items-center justify-center">
                      <span className="text-4xl">{product.image}</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900 mb-1">{product.brand}</div>
                    <div className="text-lg font-bold text-gray-900 mb-2">{product.name}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-gray-900">${product.price}</span>
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm text-gray-600">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Floating Promotional Elements */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-2xl p-4 shadow-xl transform rotate-12 hover:rotate-6 transition-transform">
                <div className="text-center">
                  <div className="text-2xl mb-1">🔥</div>
                  <div className="text-xs font-bold">Limited</div>
                  <div className="text-xs">Edition</div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-green-200 transform -rotate-6 hover:rotate-0 transition-transform">
                <div className="text-center">
                  <div className="text-2xl mb-1">🎁</div>
                  <div className="text-xs font-semibold text-gray-900">Free Gift</div>
                  <div className="text-xs text-gray-600">With $50+</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Features Bar */}
          <div className="mt-16 bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/30 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl text-white">🔬</span>
                </div>
                <h4 className="font-semibold text-gray-900">AI Beauty Assistant</h4>
                <p className="text-sm text-gray-600">Personalized recommendations</p>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl text-white">📱</span>
                </div>
                <h4 className="font-semibold text-gray-900">Virtual Try-On</h4>
                <p className="text-sm text-gray-600">See before you buy</p>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl text-white">🚚</span>
                </div>
                <h4 className="font-semibold text-gray-900">Fast Delivery</h4>
                <p className="text-sm text-gray-600">Same-day in select cities</p>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl text-white">💎</span>
                </div>
                <h4 className="font-semibold text-gray-900">Loyalty Rewards</h4>
                <p className="text-sm text-gray-600">Earn points on every purchase</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}