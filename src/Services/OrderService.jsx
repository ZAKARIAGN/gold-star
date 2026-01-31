import { HandleErr } from "../Components/HAndleErr";
import { ToJson } from "../Components/ToJson";
import Api from "./api";

export const getAllOrders = async (setErr) => {
  try {
    const res = await Api.get("/orders");
    let data = ToJson(res);
    return data.orders;
  } catch (err) {
    HandleErr(err, setErr);
  }
};

export const searchOrder = async (query, setErr) => {
  try {
    if (!query.trim()) return []; 

    const res = await Api.get(`/orders/search?q=${query}`);
    let data = ToJson(res);
    return data.orders || [];
  } catch (err) {
    HandleErr(err, setErr);
    return [];
  }
};



export const updateStatus = async (orderID, newStatus, setErr) => {
  try {
    const res = await Api.patch(`/orders/${orderID}/status`, {
      status: newStatus,
    });
    let data = ToJson(res);
    return data.order;
  } catch (err) {
    HandleErr(err, setErr);
  }
};
