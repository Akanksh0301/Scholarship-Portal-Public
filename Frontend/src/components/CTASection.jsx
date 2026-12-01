import React from 'react';

const CTASection = () => {
  return (
    <div className="bg-indigo-600 relative overflow-hidden">
      {/* Background abstract shapes */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-50"></div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl max-w-2xl">
          <span className="block mb-2">Ready to secure your future?</span>
          <span className="block text-indigo-200 text-2xl font-normal">Join thousands of students and institutions ensuring educational success.</span>
        </h2>
        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
          <button className="rounded-full bg-white px-8 py-4 text-base font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 hover:scale-105 transition-transform">
            Start Profile
          </button>
          <button className="text-base font-semibold leading-6 text-white hover:text-indigo-100 flex items-center gap-1">
            Contact Support <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
