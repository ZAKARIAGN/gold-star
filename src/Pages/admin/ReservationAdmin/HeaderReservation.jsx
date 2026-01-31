import React from 'react';
import { CalendarCheck, Users, Clock } from 'lucide-react';

const HeaderReservation = () => {
  return (
    <div className='flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 p-6 md:p-8 rounded-2xl animate-slideUp border-b border-gray-800/50 mb-6'>
      
      {/* Left Section: Title & Description */}
      <div className='flex flex-col gap-2'>
        <div className='flex items-center gap-3'>
          <div className='bg-[var(--titleColor)]/10 p-2 rounded-lg'>
            <CalendarCheck className='text-[var(--titleColor)]' size={28} />
          </div>
          <h1 
            className='text-3xl md:text-5xl text-[var(--titleColor)] font-bold tracking-tight'
            style={{ fontFamily: "Ralgine, sans-serif" }}
          >
            Reservations
          </h1>
        </div>
        <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed mt-1">
          Monitor incoming bookings, manage table availability, and ensure a seamless dining experience for your guests.
        </p>
      </div>
    </div>
  );
}

export default HeaderReservation;