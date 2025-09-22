import React from "react";
import BeautyNavigation from "../components/navigation/BeautyNavigation";
import BeautyHero from "../components/sections/BeautyHero";
import ProductShowcase from "../components/products/ProductShowcase";
import LuxuryServices from "../components/sections/LuxuryServices";
import BeautyTech from "../components/sections/BeautyTech";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <BeautyNavigation />
      <BeautyHero />
      <ProductShowcase />
      <LuxuryServices />
      <BeautyTech />

      {/* Additional Beauty Sections */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Beauty Trends & Tips
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Stay updated with the latest beauty trends, tutorials, and expert tips from industry professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Summer Glow Makeup",
              description: "Achieve that perfect summer radiance with our step-by-step guide",
              image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop",
              category: "Makeup Tutorial"
            },
            {
              title: "Skincare Routine",
              description: "Build the perfect morning and night skincare routine for your skin type",
              image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop",
              category: "Skincare Guide"
            },
            {
              title: "Color Matching",
              description: "Find your perfect foundation shade with our AI-powered color matching",
              image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
              category: "Beauty Tech"
            }
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 bg-gradient-to-br from-rose-100 to-pink-100"></div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-rose-100 text-rose-700 text-sm font-medium rounded-full mb-3">
                  {item.category}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <button className="text-rose-600 font-medium hover:text-rose-700 transition-colors">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Beauty Services */}
      <section className="py-20 bg-gradient-to-r from-rose-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Premium Beauty Services</h2>
            <p className="text-rose-100 text-lg max-w-2xl mx-auto">
              Experience luxury beauty services with our virtual consultations and personalized recommendations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "✨", title: "Virtual Try-On", description: "Try products before you buy" },
              { icon: "🎨", title: "Color Consultation", description: "Find your perfect shades" },
              { icon: "💄", title: "Makeup Tutorials", description: "Learn from beauty experts" },
              { icon: "🌟", title: "Skin Analysis", description: "Personalized skincare advice" }
            ].map((service, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-rose-100">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent mb-4">
                UNINCORE UNIVERSITY
              </h3>
              <p className="text-gray-400 mb-4">
                Your premier destination for beauty education, professional training, and industry expertise.
              </p>
              <div className="flex space-x-4">
                {["Instagram", "TikTok", "YouTube"].map((social) => (
                  <button key={social} className="text-gray-400 hover:text-rose-400 transition-colors">
                    {social}
                  </button>
                ))}
              </div>
            </div>

            {[
              {
                title: "Shop",
                items: ["Makeup", "Skincare", "Fragrance", "Hair Care", "Tools & Brushes"]
              },
              {
                title: "Services",
                items: ["Virtual Try-On", "Color Matching", "Beauty Consultation", "Tutorials"]
              },
              {
                title: "Support",
                items: ["Contact Us", "Shipping Info", "Returns", "Size Guide", "FAQ"]
              }
            ].map((column, index) => (
              <div key={index}>
                <h4 className="text-lg font-semibold mb-4">{column.title}</h4>
                <ul className="space-y-2">
                  {column.items.map((item) => (
                    <li key={item}>
                      <button className="text-gray-400 hover:text-rose-400 transition-colors">
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Unincore University. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </main>
  );
}