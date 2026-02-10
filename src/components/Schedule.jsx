import React from 'react';
import { useRoom } from '../context/RoomContext';

export default function Schedule() {
    const { getCookForDate } = useRoom();

    const days = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i);
        days.push({
            date: d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
            cook: getCookForDate(d),
            isToday: i === 0
        });
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <h2 className="text-xl font-bold text-gray-900 mb-4 px-1">Cooking Schedule</h2>
            <div className="max-w-3xl mx-auto space-y-3">
                {days.map((day, idx) => (
                    <div key={idx} className={`p-5 rounded-2xl border flex justify-between items-center ${day.isToday ? 'bg-orange-50 border-orange-200 shadow-sm' : 'bg-white border-gray-100 shadow-sm'}`}>
                        <div>
                            <p className={`text-xs font-bold uppercase tracking-wider ${day.isToday ? 'text-orange-600' : 'text-gray-400'}`}>
                                {day.date} {day.isToday && '(Today)'}
                            </p>
                            <p className="text-lg font-bold text-gray-800 mt-1">{day.cook}</p>
                        </div>
                        {day.isToday && <span className="text-2xl">👨‍🍳</span>}
                    </div>
                ))}
                <div className="mt-6 p-4 bg-blue-50 text-blue-800 rounded-xl text-sm border border-blue-100">
                    <strong>Rule:</strong> Each member cooks for 2 consecutive days. Cycle repeats automatically.
                </div>
            </div>
        </div>
    );
}
