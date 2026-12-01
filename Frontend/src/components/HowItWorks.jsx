import React from 'react';

const steps = [
  {
    id: '01',
    name: 'Profile Creation',
    description: 'Students create a verified profile adding their academic standing and financial background.',
  },
  {
    id: '02',
    name: 'AI Risk Analysis',
    description: 'Our proprietary algorithm analyzes the data to calculate dropout risk and flag financial needs.',
  },
  {
    id: '03',
    name: 'Scholarship Matching',
    description: 'The system automatically matches the student profiles with relevant available scholarships.',
  },
  {
    id: '04',
    name: 'Funding Delivered',
    description: 'Providers review the high-priority matches and distribute funds directly to the institution.',
  },
];

const HowItWorks = () => {
  return (
    <div id="how-it-works" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">How It Works</h2>
          <p className="mt-4 text-lg text-gray-600">
            A seamless, AI-driven pipeline to secure futures.
          </p>
        </div>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-12 left-10 right-10 h-0.5 bg-indigo-100"></div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, stepIdx) => (
              <div key={step.name} className="relative text-center lg:text-left pt-8 lg:pt-0">
                <div className="lg:absolute lg:-top-6 left-1/2 lg:left-0 transform lg:-translate-x-0 -translate-x-1/2 mb-6 lg:mb-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-xl border-4 border-white shadow-sm">
                    {step.id}
                  </div>
                </div>
                <div className="lg:mt-16">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.name}</h3>
                  <p className="text-gray-600 leading-relaxed text-center lg:text-left">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
