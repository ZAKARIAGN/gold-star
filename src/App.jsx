import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Register from "./Pages/Auth/Register";
import Login from "./Pages/Auth/Login";
import { ContextProvider } from "./Context/ContextProvider";
import { ToastContainer } from "react-toastify";
import AdminLayout from "./Layout/adminLayout";
import Dashboard from "./Pages/admin/DashboardAdmin/Dashboard";
import Products from "./Pages/admin/ProductsAdmin/Products";
import Reservations from "./Pages/admin/ReservationAdmin/Reservations";
import Orders from "./Pages/admin/OrdersAmdin/Orders";
import Home from "./Pages/user/Home/Home";
import Menu from "./Pages/user/Menu/Menu";
import About from "./Pages/user/About/About";
import Reservation from "./Pages/user/Reservations/Reservation";
import Contact from "./Pages/user/Contact/Contact";
import UserLayout from "./Layout/UserLayout";
import ReservationHestory from "./Pages/user/Reservations/ReservationHestory";
import ShowDish from "./Pages/user/Menu/showDish";
import Order from "./Pages/user/Orders/Order";
import MyOrders from "./Pages/user/Orders/MyOrders";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ContextProvider>
          <ToastContainer />
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="/admin" element={<AdminLayout />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="dishes" element={<Products />} />
              <Route path="orders" element={<Orders />} />

              <Route path="reservations" element={<Reservations />} />
            </Route>

            <Route path="/user" element={<UserLayout />}>
              <Route path="home" element={<Home />} />
              <Route path="menu" element={<Menu />} />
              <Route path="showDish/:id" element={<ShowDish />} />
              <Route path="about" element={<About />} />
              <Route path="reservation" element={<Reservation />} />
              <Route path="contact" element={<Contact />} />
              <Route
                path="reservation-history"
                element={<ReservationHestory />}
              />
              <Route path="placeOrder" element={<Order />} />
              <Route path="my-orders" element={<MyOrders />} />
            </Route>
          </Routes>
        </ContextProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
