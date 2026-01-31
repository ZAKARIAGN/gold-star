import { HandleErr } from "../Components/HAndleErr";
import { ToJson } from "../Components/ToJson";
import Api from "./api";

export const getAllReservations = async (setErr) => {
  try {
    const res = await Api.get("/reservation");
    let data = ToJson(res);
    return data.reservations;
  } catch (e) {
    HandleErr(e, setErr);
  }
};


export const searchReservation = async (query,setErr) => {
  try{
      if (!query.trim()) return []; 

      const res = await Api.get(`/reservation/search/?q=${query}`);
      let data = ToJson(res);
      return data.reservations
  }catch (err) {
    HandleErr(err, setErr);
    return [];
  }
}


export const updateStatus = async (resID, newStatus, setErr) => {
  try {
    const res = await Api.patch(`/reservation/${resID}/status`, {
      status: newStatus,
    });
    let data = ToJson(res);
    return data.reservation;
  } catch (err) {
    HandleErr(err, setErr);
  }
};
