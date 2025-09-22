"use client";

import { useState } from "react";

export default function LuxuryServices() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const luxuryServices = [
    {
      id: "consultation",
      title: "Personal Beauty Consultation",
      subtitle: "1-on-1 Expert Guidance",
      description: "Experience a bespoke beauty consultation with our expert makeup artists and skincare specialists. Discover your perfect shade matches, learn professional techniques, and receive personalized product recommendations.",
      features: [
        "60-minute virtual consultation",
        "Personalized color palette creation",
        "Professional makeup tutorial",
        "Skincare routine optimization",
        "Curated product selection"
      ],
      price: "Complimentary",
      originalPrice: "$150",
      image: "👩‍🎨",
      cta: "Book Your Session",
      exclusive: true
    },
    {
      id: "masterclass",
      title: "Beauty Masterclass Series",
      subtitle: "Learn from Industry Legends",
      description: "Join exclusive masterclasses led by celebrity makeup artists and skincare experts. Master the art of contouring, perfect your skincare routine, and discover industry secrets.",
      features: [
        "Live interactive sessions",
        "Celebrity guest instructors",
        "Exclusive technique tutorials",
        "Q&A with beauty experts",
        "Certificate of completion"
      ],
      price: "$89",
      originalPrice: "$199",
      image: "🎓",
      cta: "Join Masterclass",
      popular: true
    },
    {
      id: "concierge",
      title: "Beauty Concierge Service",
      subtitle: "White-Glove Beauty Experience",
      description: "Enjoy personalized shopping assistance, early access to launches, exclusive events, and priority customer service with our premium concierge program.",
      features: [
        "Personal beauty advisor",
        "Early access to new releases",
        "Exclusive member events",
        "Complimentary gift wrapping",
        "Priority customer support"
      ],
      price: "By Invitation",
      image: "💎",
      cta: "Request Access",
      vip: true
    }
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      title: "Beauty Enthusiast",
      image: "👩",
      rating: 5,
      text: "The personal consultation changed everything! I finally found my perfect foundation shade and learned techniques that make me feel like a professional makeup artist."
    },
    {
      name: "Emily R.",
      title: "Skincare Expert",
      image: "👱‍♀️",
      rating: 5,
      text: "The masterclass series is incredible. Learning from celebrity makeup artists has elevated my skills beyond what I thought was possible."
    },
    {
      name: "Jessica L.",
      title: "VIP Member",
      image: "👩‍🦰",
      rating: 5,
      text: "The concierge service is pure luxury. Having early access to new releases and personal shopping assistance is a game-changer."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-rose-900 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-rose-500/20 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-rose-500/20 to-purple-500/20 backdrop-blur-sm border border-rose-500/30 rounded-full px-6 py-2 mb-6">
            <span className="text-rose-300">✨</span>
            <span className="text-sm font-medium text-rose-200">Luxury Beauty Services</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-rose-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              Elevate Your
            </span>
            <br />
            <span className="text-white">Beauty Journey</span>
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience unparalleled luxury with our exclusive beauty services. From personalized consultations to VIP experiences, discover what true beauty excellence feels like.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {luxuryServices.map((service, index) => (
            <div
              key={service.id}
              className={`relative group cursor-pointer transition-all duration-500 ${
                selectedService === service.id ? 'transform scale-105' : 'hover:transform hover:scale-102'
              }`}
              onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
            >
              {/* Service Card */}
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-3xl p-8 h-full hover:border-rose-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-rose-500/25">

                {/* Badge */}
                {service.exclusive && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                      EXCLUSIVE
                    </span>
                  </div>
                )}
                {service.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                {service.vip && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-purple-400 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      VIP ONLY
                    </span>
                  </div>
                )}

                {/* Service Icon */}
                <div className="text-6xl mb-6 text-center">{service.image}</div>

                {/* Service Info */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-rose-300 font-medium mb-4">{service.subtitle}</p>
                  <p className="text-gray-300 leading-relaxed">{service.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <span className="w-2 h-2 bg-gradient-to-r from-rose-400 to-purple-400 rounded-full flex-shrink-0"></span>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-3xl font-bold text-white">{service.price}</span>
                    {service.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">{service.originalPrice}</span>
                    )}
                  </div>
                  {service.originalPrice && (
                    <p className="text-green-300 text-sm font-medium mt-1">
                      Save {parseInt(service.originalPrice.replace('$', '')) - (service.price === 'Complimentary' ? 0 : parseInt(service.price.replace('$', '')))}
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1">
                  {service.cta}
                </button>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-rose-500/0 to-purple-500/0 group-hover:from-rose-500/10 group-hover:to-purple-500/10 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-4">What Our Clients Say</h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have transformed their beauty routine with our luxury services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:border-rose-300/50 transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-3xl">{testimonial.image}</div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.title}</p>
                </div>
              </div>

              <div className="flex text-yellow-400 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed">"{testimonial.text}"</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-rose-500/20 to-purple-500/20 backdrop-blur-lg border border-rose-300/30 rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Experience Luxury Beauty?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join our exclusive community and discover what personalized beauty services can do for you. Limited spots available for our premium services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1">
                Book Consultation
              </button>
              <button className="border-2 border-rose-300 text-rose-300 hover:bg-rose-300 hover:text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
