import React, { useState } from "react";
import {useNavigate} from "react-router-dom"
import { addReservation } from "../../../Services/ReservationService";
import ErrMsg from "../../../Components/ErrMsg";

const ReservationForm = () => {
  const [reservation, setReservation] = useState({
    f_client_name: "",
    l_client_name: "",
    client_email: "",
    client_phone: "",
    reservation_date: "",
    reservation_time: "",
    number_of_person: "",
    note: "",
  });

  const [err,setErr] = useState({})
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate()


  const haddleChange = (e) => {
    const { name, value } = e.target;
    setReservation({ ...reservation, [name]: value });
  };


  const haddleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try{
      setErr({})
      await addReservation(reservation,setErr,navigate);
    }catch(e){
      console.log(e)
    }finally{
      setLoading(false)
    }
  }



  return (
    <div className="w-full min-h-screen p-6 flex justify-center items-center text-[#e5e7eb]">
      <form className="w-full max-w-4xl bg-[#1a1612] rounded-2xl p-8 md:p-12 border border-[#544A40] shadow-2xl" onSubmit={haddleSubmit}>
        {/* Header Section */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-serif font-semibold text-[#d4af37]">
            Book Your Table
          </h2>
          <p className="text-gray-400 mt-2">Experience fine dining with us</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Date Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-sm uppercase tracking-wider text-gray-400 font-medium">
              Choose a Date
            </label>
            <input
              type="date"
              onChange={haddleChange}
              name="reservation_date"
              value={reservation.reservation_date}
              className="w-full border-b-2 border-[#544A40] bg-transparent py-2 focus:border-[#d4af37] outline-none transition-colors"
            />
            <ErrMsg msg={err.reservation_date?.[0]} />
          </div>

          {/* Time Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-sm uppercase tracking-wider text-gray-400 font-medium">
              Choose a Time
            </label>
            <input
              type="time"
              name="reservation_time"
              onChange={haddleChange}
              value={reservation.reservation_time}
              className="w-full border-b-2 border-[#544A40] bg-transparent py-2 focus:border-[#d4af37] outline-none transition-colors"
            />
            <ErrMsg msg={err.reservation_time?.[0]} />
          </div>

          {/* Guest Count */}
          <div className="flex flex-col gap-2">
            <label className="text-sm uppercase tracking-wider text-gray-400 font-medium">
              Guests
            </label>
            <input
              type="number"
              onChange={haddleChange}
              name="number_of_person"
              value={reservation.number_of_person}
              min="1"
              placeholder="2"
              className="w-full border-b-2 border-[#544A40] bg-transparent py-2 focus:border-[#d4af37] outline-none transition-colors"
            />
            <ErrMsg msg={err.number_of_person?.[0]} />
          </div>
        </div>

        <hr className="border-[#544A40] mb-10 opacity-30" />

        {/* Contact Details */}
        <div className="space-y-8">
          <h3 className="text-xl font-medium mb-6">Contact Details</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="group">
              <label className="block text-xs text-gray-500 mb-1 group-focus-within:text-[#d4af37]">
                First Name
              </label>
              <input
                type="text"
                name="f_client_name"
                value={reservation.f_client_name}
                onChange={haddleChange}
                className="w-full bg-[#29241F] border border-[#544A40] rounded-lg p-3 focus:ring-1 focus:ring-[#d4af37] outline-none transition-all"
              />
              <ErrMsg msg={err.f_client_name?.[0]} />
            </div>
            <div className="group">
              <label className="block text-xs text-gray-500 mb-1 group-focus-within:text-[#d4af37]">
                Last Name
              </label>
              <input
                type="text"
                name="l_client_name"
                onChange={haddleChange}
                value={reservation.l_client_name}
                className="w-full bg-[#29241F] border border-[#544A40] rounded-lg p-3 focus:ring-1 focus:ring-[#d4af37] outline-none transition-all"
              />
              <ErrMsg msg={err.l_client_name?.[0]} />
            </div>
            <div className="group">
              <label className="block text-xs text-gray-500 mb-1 group-focus-within:text-[#d4af37]">
                Email Address
              </label>
              <input
                type="email"
                name="client_email"
                onChange={haddleChange}
                value={reservation.client_email}
                
                className="w-full bg-[#29241F] border border-[#544A40] rounded-lg p-3 focus:ring-1 focus:ring-[#d4af37] outline-none transition-all"
              />
              <ErrMsg msg={err.client_email?.[0]} />
            </div>
            <div className="group">
              <label className="block text-xs text-gray-500 mb-1 group-focus-within:text-[#d4af37]">
                Phone Number
              </label>
              <input
                type="tel"
                name="client_phone"
                value={reservation.client_phone}
                onChange={haddleChange}
                className="w-full bg-[#29241F] border border-[#544A40] rounded-lg p-3 focus:ring-1 focus:ring-[#d4af37] outline-none transition-all"
              />
              <ErrMsg msg={err.client_phone?.[0]} />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-xs text-gray-500 mb-1">
              Special Requests (Optional)
            </label>
            <textarea
              name="note"
              value={reservation.note}
              rows="3"
              onChange={haddleChange}
              className="w-full bg-[#29241F] border border-[#544A40] rounded-lg p-3 focus:ring-1 focus:ring-[#d4af37] outline-none transition-all resize-none"
              placeholder="e.g. Birthday, food allergies..."
            ></textarea>
            <ErrMsg msg={err.note?.[0]} />
          </div>
        </div>

        <button
            type="submit"
            disabled={loading}
            className={`w-full mt-6 py-3 rounded-xl font-semibold transition-all duration-300 
        ${
          loading
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-amber-400 hover:bg-amber-500 hover:scale-[1.02]"
        }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Creation...
              </div>
            ) : (
              "create reservation"
            )}
          </button>
      </form>
    </div>
  );
};

export default ReservationForm;
