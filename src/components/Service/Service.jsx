import React, { useState, useEffect } from "react";

// Arrow Icon Component
const ArrowRight = ({ className }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      title: "Website Development",
      description:
        "We are responsive user-friendly websites tailored to your brand, ensuring seamless functionality, engaging design optimized.",
      delay: "delay-100",
    },
    {
      title: "Digital Marketing",
      description:
        "Boost your brand with expert digital marketing: SEO, social media, content creation, paid ads, and data-driven strategies for growth.",
      delay: "delay-200",
    },
    {
      title: "Creative Branding",
      description:
        "We design distinctive branding and visual identities that connect with your audience, boosting brand recognition and leaving.",
      delay: "delay-300",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-12 sm:mb-16">
          {/* Left Side - Title */}
          <div
            className={`transition-all duration-1000 ease-out transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <span className="inline-block px-4 py-2 border border-green-500 rounded-full text-xs sm:text-sm text-green-400 mb-4 sm:mb-6">
              Our Service
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Innovative Services That Elevate Your Brand
            </h1>
          </div>

          {/* Right Side - Description */}
          <div
            className={`transition-all duration-1000 delay-200 ease-out transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            } flex items-center`}
          >
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              We are a{" "}
              <span className="text-white font-semibold">
                digital Creative agency
              </span>{" "}
              with 25 years of experience, specializing in delivering
              cutting-edge
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ service, isVisible }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`
        group relative bg-zinc-900 rounded-2xl p-6 sm:p-8 
        transition-all duration-700 ease-out transform
        hover:bg-zinc-800 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20
        ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
        ${service.delay}
        cursor-pointer overflow-hidden
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 group-hover:from-green-500/5 group-hover:to-transparent rounded-2xl transition-all duration-500" />

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-green-400">
          {service.title}
        </h3>

        <p className="text-gray-400 text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed">
          {service.description}
        </p>

        <button className="flex items-center gap-2 text-white font-semibold group/btn">
          <span className="transition-all duration-300 group-hover:text-green-400 text-sm sm:text-base">
            Learn More
          </span>
          <ArrowRight
            className={`
              w-4 h-4 sm:w-5 sm:h-5 transition-all duration-500
              ${isHovered ? "translate-x-2 text-green-400" : "translate-x-0"}
            `}
          />
        </button>
      </div>

      {/* Animated border on hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-green-500/30 transition-all duration-500" />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/0 to-green-500/0 group-hover:from-green-500/10 group-hover:to-transparent rounded-bl-full transition-all duration-500" />
    </div>
  );
}
