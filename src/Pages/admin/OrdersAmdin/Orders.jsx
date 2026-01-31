import React, { useState } from "react";
import HeaderOrders from "./HeaderOrders";
import OrderTable from "./OrderTable";
import ShowOrder from "./ShowOrder";

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrder, setShowOrder] = useState(false);

  return (
    <div className="min-h-screen p-6 md:p-10 relative">
      <HeaderOrders />
      <OrderTable
        view={(order) => {
          setSelectedOrder(order);
          setShowOrder(true);
        }}
      />
      {showOrder && (
        <ShowOrder order={selectedOrder} onClose={() => setShowOrder(false)} />
      )}
    </div>
  );
};

export default Orders;
