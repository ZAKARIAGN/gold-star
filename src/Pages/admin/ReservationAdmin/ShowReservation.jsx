import React from "react";
import { X, User, Phone, Calendar, Users, FileText, Mail, Clock } from "lucide-react";

const ShowReservation = ({ reservation, onClose }) => {
  if (!reservation) return null;

  // Status color mapping for consistency with your table
  const statusColors = {
    pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    confirmed: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    no_show: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    completed: "text-green-400 bg-green-400/10 border-green-400/20",
    canceled: "text-red-400 bg-red-400/10 border-red-400/20",
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-[100] p-2 md:p-4">
      <div className="bg-[var(--mainBg)] border border-[var(--borderColor)] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-in fade-in zoom-in duration-200">
        
        {/* HEADER */}
        <div className="flex justify-between items-center p-5 md:p-6 border-b border-[var(--borderColor)]">
          <div className="flex items-center gap-3">
            <div className="hidden sm:block p-2 bg-[var(--titleColor)]/10 rounded-lg">
               <FileText className="text-[var(--titleColor)]" size={20} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-[var(--titleColor)] leading-tight">Reservation Detail</h1>
              <p className="text-xs text-gray-400 font-medium">Ref: #{reservation.reservation_ref}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-[var(--borderColor)] hover:bg-white/5 transition-all text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="p-5 md:p-8 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* LEFT COLUMN: CUSTOMER */}
            <div className="space-y-4">
              <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--titleColor)] opacity-70">Customer Identity</h2>
              
              <div className="flex flex-col gap-3">
                <InfoCard 
                  icon={<User size={18} />} 
                  label="Full Name" 
                  value={`${reservation.f_client_name} ${reservation.l_client_name}`} 
                />
                <InfoCard 
                  icon={<Phone size={18} />} 
                  label="Contact Phone" 
                  value={reservation.client_phone} 
                />
                <InfoCard 
                  icon={<Mail size={18} />} 
                  label="Email" 
                  value={reservation.client_email} 
                />
              </div>
            </div>

            {/* RIGHT COLUMN: BOOKING */}
            <div className="space-y-4">
              <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--titleColor)] opacity-70">Booking Logistics</h2>
              
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <InfoCard 
                    icon={<Calendar size={18} />} 
                    label="Date" 
                    value={reservation.reservation_date} 
                  />
                  <InfoCard 
                    icon={<Clock size={18} />} 
                    label="Time" 
                    value={reservation.reservation_time} 
                  />
                </div>

                <InfoCard 
                  icon={<Users size={18} />} 
                  label="Guest Count" 
                  value={`${reservation.number_of_person} People`} 
                />
                
                <InfoCard 
                  icon={<FileText size={18} />} 
                  label="Current Status" 
                  value={reservation.status} 
                  statusClass={statusColors[reservation.status?.toLowerCase()]}
                />
              </div>
            </div>

            {/* FULL WIDTH: NOTE */}
            {reservation.note && (
              <div className="md:col-span-2 mt-2">
                <div className="p-4 bg-white/5 border border-dashed border-[var(--borderColor)] rounded-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                    <FileText size={40} />
                  </div>
                  <p className="text-[10px] font-bold uppercase opacity-50 mb-2 tracking-widest text-[var(--titleColor)]">Guest Requests / Notes</p>
                  <p className="text-sm text-gray-300 italic leading-relaxed relative z-10">
                    "{reservation.note}"
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 md:p-6 bg-white/[0.02] border-t border-[var(--borderColor)] flex justify-end">
          <button 
            onClick={onClose}
            className="w-full md:w-auto px-10 py-3 bg-[var(--titleColor)] text-black rounded-xl font-black uppercase tracking-wider hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
          >
            Close View
          </button>
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, label, value, statusClass }) => (
  <div className="flex items-center gap-4 p-3.5 rounded-xl border border-[var(--borderColor)]/40 bg-white/[0.02] hover:border-[var(--borderColor)] transition-colors group">
    <div className="p-2.5 rounded-lg bg-[var(--titleColor)]/10 text-[var(--titleColor)] group-hover:bg-[var(--titleColor)] group-hover:text-black transition-all">
      {icon}
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[9px] uppercase font-bold text-gray-500 mb-0.5 tracking-tight">{label}</p>
      <p className={`text-sm font-bold truncate ${statusClass ? `px-2 py-0.5 rounded-md inline-block border ${statusClass}` : 'text-gray-200'}`}>
        {value || "N/A"}
      </p>
    </div>
  </div>
);

export default ShowReservation;