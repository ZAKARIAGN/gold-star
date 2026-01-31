import { ShoppingBag, User, X, MapPin, Tag, Phone } from "lucide-react";
import React from "react";

const ShowOrder = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md z-[100] p-2 md:p-4">
      {/* MODAL CONTAINER */}
      <div className="bg-[var(--mainBg)] border border-[var(--borderColor)] w-full max-w-2xl rounded-2xl md:rounded-3xl shadow-2xl flex flex-col max-h-[95vh] md:max-h-[90vh] overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 md:p-6 border-b border-[var(--borderColor)] bg-[var(--titleColor)]/5">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="bg-[var(--titleColor)] p-2.5 md:p-3 rounded-xl shadow-lg">
              <ShoppingBag className="text-[var(--mainBg)] w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg md:text-2xl text-[var(--titleColor)] leading-none">
                Order Details
              </h1>
              <p className="text-[10px] md:text-xs opacity-60 tracking-widest uppercase mt-1">
                Ref: {order.ref || "N/A"}
              </p>
            </div>
          </div>
          <button
            className="p-2 rounded-xl border border-[var(--borderColor)] hover:bg-red-500 hover:text-white transition-all active:scale-95"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="overflow-y-auto p-4 md:p-6 space-y-6">
          {/* INFO TILES GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            <InfoTile
              icon={<User size={18} />}
              label="Client"
              value={`${order.l_client_name} ${order.f_client_name}`}
            />
            <InfoTile
              icon={<Phone size={18} />}
              label="Contact"
              value={order.client_phone}
            />
            <div className="sm:col-span-2">
              <InfoTile
                icon={<MapPin size={18} />}
                label="Delivery Address"
                value={order.address}
              />
            </div>
          </div>

          {/* ARTICLES SECTION */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <Tag size={16} className="text-[var(--titleColor)]" />
              <h2 className="text-xs font-black uppercase tracking-widest opacity-70">
                Items List
              </h2>
            </div>

            {/* RESPONSIVE TABLE CONTAINER */}
            <div className="border border-[var(--borderColor)] rounded-2xl overflow-hidden bg-[var(--titleColor)]/5">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[400px]">
                  <thead className="bg-[var(--titleColor)]/10 text-[var(--titleColor)] text-[10px] uppercase font-bold">
                    <tr>
                      <th className="p-4">Product</th>
                      <th className="p-4 text-center">Qty</th>
                      <th className="p-4 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--borderColor)]/30">
                    {order?.items && order.items.length > 0 ? (
                      order.items.map((item, index) => (
                        <tr
                          key={item.id || index}
                          className="hover:bg-[var(--titleColor)]/5 transition-colors"
                        >
                          <td className="p-4 font-medium text-sm text-white">
                            {item.name}
                          </td>
                          <td className="p-4 text-center">
                            <span className="bg-[var(--mainBg)] border border-[var(--borderColor)] px-2.5 py-1 rounded-lg text-xs font-black">
                              {item.qtte}
                            </span>
                          </td>
                          <td className="p-4 text-right font-bold text-[var(--titleColor)]">
                            {item.total_price}{" "}
                            <span className="text-[10px]">DH</span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="3"
                          className="p-8 text-center opacity-50 italic text-sm"
                        >
                          No items found for this order.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 md:p-6 border-t border-[var(--borderColor)] bg-[var(--titleColor)]/5 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="text-center sm:text-left">
            <p className="text-[10px] font-black opacity-50 uppercase tracking-widest mb-1">
              Grand Total
            </p>
            <div className="flex items-baseline justify-center sm:justify-start gap-1">
              <span className="text-3xl md:text-4xl font-black text-[var(--titleColor)] tracking-tight">
                {order.total_price}
              </span>
              <span className="text-sm font-bold opacity-70">DH</span>
            </div>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-2 w-full sm:w-auto">
            <div
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-[var(--titleColor)]/30 bg-[var(--titleColor)]/10 text-[var(--titleColor)]`}
            >
              {order.status || "Processing"}
            </div>
            <p className="text-[10px] opacity-40 italic font-medium">
              Payment on delivery
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Updated InfoTile for better mobile padding
const InfoTile = ({ icon, label, value }) => (
  <div className="flex items-center sm:items-start gap-3 md:gap-4 p-3 md:p-4 rounded-2xl border border-[var(--borderColor)]/50 bg-[var(--titleColor)]/5 hover:bg-[var(--titleColor)]/[0.08] transition-all">
    <div className="bg-[var(--mainBg)] p-2 md:p-2.5 rounded-xl border border-[var(--borderColor)] text-[var(--titleColor)] shrink-0 shadow-sm">
      {React.cloneElement(icon, { size: 18 })}
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[10px] uppercase font-black opacity-40 mb-1 tracking-tight">
        {label}
      </p>
      <p className="text-xs md:text-sm font-bold truncate text-white">
        {value}
      </p>
    </div>
  </div>
);

export default ShowOrder;
