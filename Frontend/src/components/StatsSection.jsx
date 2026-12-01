import React from 'react';

const stats = [
  { id: 1, name: 'Funds Distributed', value: '₹50M+' },
  { id: 2, name: 'Students Helped', value: '120K+' },
  { id: 3, name: 'Retention Rate', value: '94%' },
  { id: 4, name: 'Institutions', value: '500+' },
];

const StatsSection = () => {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="mx-auto flex max-w-xs flex-col gap-y-2">
              <dt className="text-base/7 text-gray-500 font-medium">{stat.name}</dt>
              <dd className="order-first text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default StatsSection;
