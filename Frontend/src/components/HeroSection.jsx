import React from 'react';

const HeroSection = () => {
  return (
    <div className="relative pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-indigo-50 blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 rounded-full bg-blue-50 blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Prevent Student Dropouts with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">AI-Powered</span> Dropout Risk Prediction
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              Identify financially vulnerable but academically deserving students and seamlessly connect them with the right scholarships and funding opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 text-base font-semibold text-white bg-indigo-600 rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/30 transform hover:-translate-y-1">
                Get Started
              </button>
              <button className="px-8 py-4 text-base font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-full hover:border-gray-300 hover:bg-gray-50 transition-all">
                Explore Scholarships
              </button>
            </div>
          </div>

          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Main visual - Dashboard Mockup / Image representation */}
            <div className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-[80%] bg-gradient-to-tr from-indigo-50 to-blue-50 rounded-3xl border border-white/50 shadow-2xl overflow-visible">

              {/* Abstract pattern showing students/network */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden bg-white/40 backdrop-blur-sm">
                <div className="absolute inset-4 rounded-2xl bg-indigo-600/5 border border-indigo-100/50 flex items-center justify-center">
                  {/* Placeholder for real image, using CSS art for now to represent the platform */}
                  <div className="w-full h-full p-6 flex flex-col gap-4">
                    <div className="h-48 w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                      <div className="w-1/3 h-4 bg-gray-100 rounded mb-4"></div>
                      <div className="flex items-end gap-2 h-24">
                        <div className="w-1/6 bg-indigo-100 rounded-t-md h-1/3"></div>
                        <div className="w-1/6 bg-indigo-200 rounded-t-md h-1/2"></div>
                        <div className="w-1/6 bg-indigo-300 rounded-t-md h-3/4"></div>
                        <div className="w-1/6 bg-indigo-400 rounded-t-md h-full"></div>
                        <div className="w-1/6 bg-indigo-500 rounded-t-md h-4/5"></div>
                        <div className="w-1/6 bg-indigo-600 rounded-t-md h-full"></div>
                      </div>
                    </div>
                    <div className="flex gap-4 h-full">
                      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100"></div>
                      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <div className="absolute -left-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce cursor-default" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">AI Match Score</p>
                    <p className="text-lg font-bold text-gray-900">92%</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute -right-8 bottom-1/3 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce cursor-default" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">High Risk Detected</p>
                    <p className="text-xs text-gray-500 font-medium">Intervention suggested</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;
