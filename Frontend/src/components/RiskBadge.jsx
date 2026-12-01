import React from 'react';

const RiskBadge = ({ level, value }) => {
    // Risk levels:
    // HIGH → red badge 🔴
    // MEDIUM → yellow badge 🟡
    // LOW → green badge 🟢

    const config = {
        HIGH: {
            container: 'bg-rose-50 text-rose-700 border-rose-100',
            dot: '🔴'
        },
        MEDIUM: {
            container: 'bg-amber-50 text-amber-700 border-amber-100',
            dot: '🟡'
        },
        LOW: {
            container: 'bg-emerald-50 text-emerald-700 border-emerald-100',
            dot: '🟢'
        }
    };

    const current = config[level] || config.LOW;
    const percentage = Math.round(value * 100);

    return (
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider shadow-sm ${current.container}`}>
            <span className="text-[14px] leading-none">{current.dot}</span>
            <span>{level} • {percentage}%</span>
        </div>
    );
};

export default RiskBadge;
