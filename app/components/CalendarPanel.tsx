import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowLeft } from 'lucide-react';

interface CalendarPanelProps {
  onClose: () => void
}

export default function CalendarPanel({ onClose }: CalendarPanelProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2023, 10, 16));
  const [selectedDate, setSelectedDate] = useState(16);

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        isPrevMonth: true
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        isCurrentMonth: true,
        isPrevMonth: false
      });
    }

    const remainingDays = 49 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        isCurrentMonth: false,
        isPrevMonth: false
      });
    }

    return days;
  };

  const days = getDaysInMonth(currentDate);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <div className="absolute right-0 top-[72px] bottom-0 w-80 z-40 bg-[#1A1A1A] text-white rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-4 bg-[#1A1A1A]">
        <div className="flex items-center space-x-3">
          <ArrowLeft className="w-5 h-5 cursor-pointer hover:opacity-70" onClick={onClose} />
          <span className="text-base font-medium">Calendar</span>
        </div>
        <X className="w-5 h-5 cursor-pointer hover:opacity-70" onClick={onClose} />
      </div>
      <div className="flex items-center justify-center py-4 px-4">
        <button 
          onClick={handlePrevMonth}
          className="p-1 hover:bg-white/10 rounded transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 text-center">
          <span className="text-base font-medium">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
        </div>
        <button 
          onClick={handleNextMonth}
          className="p-1 hover:bg-white/10 rounded transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="px-2 pb-4">
        <div className="grid grid-cols-7 mb-2">
          {daysOfWeek.map((day, index) => (
            <div 
              key={index} 
              className="text-center py-2 text-[10px] text-gray-500 font-medium"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-0">
          {days.map((dayObj, index) => {
            const isSelected = dayObj.isCurrentMonth && dayObj.day === selectedDate;
            const isToday = dayObj.isCurrentMonth && dayObj.day === 16; // Nov 16 is highlighted
            
            return (
              <div
                key={index}
                onClick={() => dayObj.isCurrentMonth && setSelectedDate(dayObj.day)}
                className={`
                  aspect-square flex items-center justify-center text-[9.94px]
                  cursor-pointer transition-colors relative
                  ${dayObj.isCurrentMonth ? 'text-white' : 'text-[#969696]'}
                  ${isToday ? 'bg-[#2525E6] rounded-[200px] py-0.5 px-2' : 'hover:bg-white/5'}
                `}
              >
                <span className={`${isToday ? 'font-semibold' : ''}`}>
                  {dayObj.day}
                </span>
                {!dayObj.isCurrentMonth && dayObj.isPrevMonth && dayObj.day === 1 && index < 7 && (
                  <span className="absolute top-1 left-1 text-[9px] text-gray-600">
                    {monthNames[currentDate.getMonth() - 1]?.slice(0, 3).toUpperCase()}
                  </span>
                )}
                {!dayObj.isCurrentMonth && !dayObj.isPrevMonth && dayObj.day === 1 && (
                  <span className="absolute top-1 left-1 text-[9px] text-gray-600">
                    DEC
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}