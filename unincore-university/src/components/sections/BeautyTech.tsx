"use client";

import { useState } from "react";

export default function BeautyTech() {
  const [activeFeature, setActiveFeature] = useState("virtual-try-on");

  const techFeatures = [
    {
      id: "virtual-try-on",
      title: "Virtual Try-On Technology",
      subtitle: "See Before You Buy",
      description:
        "Experience our revolutionary AR technology that lets you try on makeup and see how products look on your face in real-time.",
      features: [
        "Real-time makeup application",
        "Accurate skin tone matching",
        "Multiple product testing",
        "HD quality rendering",
        "Share your looks",
      ],
      demo: "💄",
      stats: { users: "2M+", accuracy: "98%", products: "1000+" },
      color: "from-pink-500 to-rose-500",
    },
    {
      id: "ai-matching",
      title: "AI Color Matching",
      subtitle: "Perfect Shade Every Time",
      description:
        "Our advanced AI analyzes your skin tone, undertones, and preferences to recommend the perfect shades for foundation, concealer, and more.",
      features: [
        "Skin tone analysis",
        "Undertone detection",
        "Personalized recommendations",
        "Color harmony matching",
        "Seasonal adjustments",
      ],
      demo: "🎨",
      stats: { matches: "500K+", satisfaction: "96%", brands: "50+" },
      color: "from-purple-500 to-indigo-500",
    },
    {
      id: "skin-analysis",
      title: "AI Skin Analysis",
      subtitle: "Personalized Skincare Solutions",
      description:
        "Get a comprehensive skin analysis using computer vision to identify your skin concerns and receive customized product recommendations.",
      features: [
        "Pore size analysis",
        "Texture assessment",
        "Dark spot detection",
        "Hydration levels",
        "Custom routine builder",
      ],
      demo: "🔬",
      stats: { scans: "1M+", accuracy: "94%", improvements: "87%" },
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: "beauty-quiz",
      title: "Smart Beauty Quiz",
      subtitle: "Discover Your Beauty Profile",
      description:
        "Take our intelligent beauty quiz that learns your preferences and lifestyle to curate the perfect product selection just for you.",
      features: [
        "Lifestyle assessment",
        "Preference learning",
        "Budget optimization",
        "Trend analysis",
        "Routine simplification",
      ],
      demo: "📝",
      stats: { quizzes: "750K+", matches: "92%", repeat: "78%" },
      color: "from-amber-500 to-orange-500",
    },
  ];

  const currentFeature =
    techFeatures.find((f) => f.id === activeFeature) || techFeatures[0];

  // Safety guard: ensure a feature is selected for strict TS
  if (!currentFeature) {
    return null;
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-purple-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-rose-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200 rounded-full px-6 py-2 mb-6">
            <span className="text-blue-600">🚀</span>
            <span className="text-sm font-medium text-blue-700">
              Beauty Technology
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            The Future of
            <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Beauty Tech
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience cutting-edge technology that&apos;s revolutionizing how
            we discover, try, and buy beauty products. Our AI-powered tools make
            beauty shopping smarter and more personalized than ever.
          </p>
        </div>

        {/* Feature Navigation */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-2 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
            {techFeatures.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={`p-4 rounded-xl text-left transition-all duration-300 ${
                  activeFeature === feature.id
                    ? `bg-gradient-to-r ${feature.color} text-white shadow-lg transform scale-105`
                    : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                <div className="text-2xl mb-2">{feature.demo}</div>
                <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                <p
                  className={`text-xs ${
                    activeFeature === feature.id
                      ? "text-white/80"
                      : "text-gray-500"
                  }`}
                >
                  {feature.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Feature Showcase */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Demo Area */}
            <div
              className={`bg-gradient-to-br ${currentFeature.color} p-12 flex items-center justify-center relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative text-center text-white">
                <div className="text-8xl mb-6 animate-pulse">
                  {currentFeature.demo}
                </div>
                <h3 className="text-3xl font-bold mb-4">
                  {currentFeature.title}
                </h3>
                <p className="text-lg text-white/90 mb-8">
                  {currentFeature.subtitle}
                </p>

                {/* Interactive Demo Button */}
                <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold py-4 px-8 rounded-2xl hover:bg-white/30 transition-all duration-300 hover:transform hover:scale-105">
                  Try Live Demo
                </button>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {Object.entries(currentFeature.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold">{value}</div>
                      <div className="text-sm text-white/80 capitalize">
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {currentFeature.title}
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {currentFeature.description}
              </p>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {currentFeature.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 group"
                  >
                    <div
                      className={`w-3 h-3 rounded-full bg-gradient-to-r ${currentFeature.color} group-hover:scale-125 transition-transform duration-300`}
                    ></div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  className={`w-full bg-gradient-to-r ${currentFeature.color} text-white font-bold py-4 rounded-2xl hover:shadow-xl hover:shadow-pink-500/25 hover:-translate-y-1 transition-all duration-300`}
                >
                  Experience Now
                </button>
                <button className="w-full border-2 border-gray-300 text-gray-700 font-semibold py-4 rounded-2xl hover:border-gray-400 hover:text-gray-900 transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Benefits */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose Our Beauty Tech?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "⚡",
                title: "Lightning Fast",
                description:
                  "Get instant results with our optimized AI algorithms that process your data in milliseconds.",
              },
              {
                icon: "🎯",
                title: "Precision Accuracy",
                description:
                  "Our technology delivers 95%+ accuracy rates, ensuring you get the perfect recommendations.",
              },
              {
                icon: "🔐",
                title: "Privacy First",
                description:
                  "Your data is secure and never shared. All processing happens locally on your device.",
              },
              {
                icon: "📱",
                title: "Cross-Platform",
                description:
                  "Access our tools anywhere - web, mobile app, or in-store kiosks for seamless experience.",
              },
              {
                icon: "🌟",
                title: "Always Learning",
                description:
                  "Our AI continuously improves by learning from millions of beauty preferences and trends.",
              },
              {
                icon: "🎨",
                title: "Creative Freedom",
                description:
                  "Experiment with unlimited looks and combinations to discover your unique beauty style.",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-12 text-white">
            <h3 className="text-4xl font-bold mb-4">
              Ready to Transform Your Beauty Routine?
            </h3>
            <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
              Join millions of beauty enthusiasts who are already using our
              AI-powered tools to discover their perfect look.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-pink-600 font-bold py-4 px-8 rounded-2xl hover:bg-pink-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                Start Your Beauty Journey
              </button>
              <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-2xl hover:bg-white/10 transition-all duration-300">
                Watch Demo Video
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
