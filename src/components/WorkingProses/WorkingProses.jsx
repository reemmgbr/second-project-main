import React from "react";
import Button from "../Button/Button";

const WorkingProcess = () => {
  const processSteps = [
    {
      step: "Step01",
      title: "Research",
      description: "In-depth research to uncover insights and drive informed",
      phase: "Working Phases",
    },
    {
      step: "Step02",
      title: "Concept Design",
      description:
        "Creative concept designs that transform ideas into impactful",
      phase: "The Process Behind the",
    },
    {
      step: "Step03",
      title: "Implementation",
      description:
        "Efficient implementation of the tailored strategies to achieve",
      phase: "Magic Step by Step",
    },
    {
      step: "Step04",
      title: "Testing",
      description: "Testing to ensure flawless functionality and optimal user",
      phase: "",
    },
  ];

  return (
    <section className="py-16 bg-[#0e0f11]  py-32 ">
      <div className="container mx-auto px-4 ">
        {/* Header Section */}
        <div className="text-center mb-12 text-white">

            <Button />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-white">
            The Process Behind the{" "}
            <span className="font-semibold ">Magic Step by Step</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Step Card */}
              <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                {/* Step Number */}
                <div className="mb-4">
                  <span className="text-2xl font-bold text-blue-600">
                    {step.step}
                  </span>
                </div>

                {/* Step Title */}
                <h3 className="text-xl font-semibold  mb-3">{step.title}</h3>

                {/* Step Description */}
                <p className="text-gray-600 flex-grow">{step.description}</p>

                {/* Decorative Line */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-500">{step.phase}</span>
                </div>

                {/* Hover Effect Indicator */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-blue-600 group-hover:w-full transition-all duration-300"></div>
              </div>

              {/* Connector Lines for Desktop */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300 transform -translate-y-1/2 z-0">
                  <div className="absolute -right-2 -top-1.5 w-3 h-3 border-r-2 border-t-2 border-gray-300 transform rotate-45"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Progress Bar */}
        <div className="lg:hidden mt-8">
          <div className="flex justify-between items-center px-4">
            {processSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-3 h-3 bg-blue-600 rounded-full mb-2"></div>
                {index < processSteps.length - 1 && (
                  <div className="w-12 h-0.5 bg-gray-300 -mt-2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingProcess;
