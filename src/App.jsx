import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./Pages/Auth/Register";
import Login from "./Pages/Auth/Login";
import { ContextProvider } from "./Context/ContextProvider";
import { ToastContainer } from "react-toastify";
import AdminLayout from "./Layout/adminLayout";
import Dashboard from "./Pages/admin/DashboardAdmin/Dashboard";
import Products from "./Pages/admin/ProductsAdmin/Products";
import Reservations from "./Pages/admin/ReservationAdmin/Reservations";
import Orders from "./Pages/admin/OrdersAmdin/Orders";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ContextProvider>
          <ToastContainer />
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            <Route path="/admin" element={<AdminLayout/>}>
              <Route path="dashboard" element={<Dashboard/>}/>
              <Route path="dishes" element={<Products/>}/>
              <Route path="orders" element={<Orders/>}/>
              <Route path="reservations" element={<Reservations/>}/>
            </Route>
          </Routes>
        </ContextProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
