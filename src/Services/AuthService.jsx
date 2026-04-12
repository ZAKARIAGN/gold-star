import Api from "./api";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { HandleErr } from "../Components/HAndleErr";

export const RegisterService = async (user, setErr, navigate) => {
  try {
    await Api.post("/register", user);
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  } catch (err) {
    HandleErr(err, setErr);
  }
};

export const LoginService = async (user, setErr, navigate) => {
  try {
    const res = await Api.post("/login", user);

    Cookies.set("token", res.data.user.token, { expires: 7, path: "/" });
    setTimeout(() => {
      navigate(res.data.redirect_to);
    }, 1000);
  } catch (err) {
    HandleErr(err, setErr);
  }
};
