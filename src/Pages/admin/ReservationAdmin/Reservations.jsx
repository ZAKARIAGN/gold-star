import React, { useState } from "react";
import HeaderOrders from "../OrdersAmdin/HeaderOrders";
import HeaderReservation from "./HeaderReservation";
import ReservationTable from "./ReservationTable";
import ShowReservation from "./ShowReservation";

const Reservations = () => {
  const [showRes, setShowRes] = useState(false);
  const [selectedRes, setSelectedRes] = useState(null);
  return (
    <div className="min-h-screen p-6 md:p-10 relative">
      <HeaderReservation />
      <ReservationTable
        view={(Reservation) => {
          setSelectedRes(Reservation);
          setShowRes(true);
        }}
      />

      {showRes && (
        <ShowReservation
          reservation={selectedRes}
          onClose={() => setShowRes(false)}
        />
      )}
    </div>
  );
};

export default Reservations;
