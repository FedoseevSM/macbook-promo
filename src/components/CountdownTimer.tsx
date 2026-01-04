import React, { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';
export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      // End of current month
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      const difference = endOfMonth.getTime() - now.getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(difference / (1000 * 60 * 60) % 24),
          minutes: Math.floor(difference / 1000 / 60 % 60),
          seconds: Math.floor(difference / 1000 % 60)
        });
      }
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);
  return <div className="inline-flex flex-wrap justify-center gap-4 bg-gray-900/50 backdrop-blur-md border border-red-500/30 p-4 rounded-2xl shadow-lg shadow-red-500/10">
      <div className="flex items-center gap-2 text-red-400 font-bold mr-2">
        <Timer className="w-5 h-5 animate-pulse" />
        <span className="uppercase text-xs tracking-wider">
          До конца челленджа:
        </span>
      </div>

      <div className="flex gap-4 text-center">
        <div className="flex flex-col">
          <span className="text-2xl md:text-3xl font-bold text-white tabular-nums leading-none">
            {timeLeft.days.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] text-gray-400 uppercase">Дней</span>
        </div>
        <span className="text-2xl md:text-3xl font-bold text-gray-600 leading-none">
          :
        </span>
        <div className="flex flex-col">
          <span className="text-2xl md:text-3xl font-bold text-white tabular-nums leading-none">
            {timeLeft.hours.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] text-gray-400 uppercase">Часов</span>
        </div>
        <span className="text-2xl md:text-3xl font-bold text-gray-600 leading-none">
          :
        </span>
        <div className="flex flex-col">
          <span className="text-2xl md:text-3xl font-bold text-white tabular-nums leading-none">
            {timeLeft.minutes.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] text-gray-400 uppercase">Мин</span>
        </div>
        <span className="text-2xl md:text-3xl font-bold text-gray-600 leading-none">
          :
        </span>
        <div className="flex flex-col">
          <span className="text-2xl md:text-3xl font-bold text-red-500 tabular-nums leading-none">
            {timeLeft.seconds.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] text-gray-400 uppercase">Сек</span>
        </div>
      </div>
    </div>;
}