import React from 'react';

const RoleCard = ({ title, description, icon, isSelected, onSelect }) => {
  return (
    <div 
      onClick={onSelect}
      className={`relative flex items-center p-6 sm:p-8 rounded-2xl cursor-pointer transition-all duration-300 transform group
        ${isSelected 
          ? 'bg-indigo-50/50 border-2 border-indigo-600 shadow-md scale-[1.02]' 
          : 'bg-white border-2 border-gray-100 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-1'
        }
      `}
    >
      <div className="flex-shrink-0 mr-6 sm:mr-8 hidden sm:block">
        <div className={`w-24 h-24 rounded-xl flex items-center justify-center text-3xl transition-colors ${isSelected ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-50 text-gray-500 group-hover:bg-indigo-50 group-hover:text-indigo-500'}`}>
          {icon}
        </div>
      </div>
      
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2 sm:hidden">
          <div className="text-2xl">{icon}</div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        <h3 className="text-xl font-bold text-gray-900 hidden sm:block mb-2">{title}</h3>
        
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-1">
          {description}
        </p>
      </div>

      {isSelected && (
        <div className="absolute top-4 right-4">
          <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center shadow-sm">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleCard;
