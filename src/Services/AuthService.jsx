import Api from "./api";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { HandleErr } from "../Components/HAndleErr";
import { ToJson } from "../Components/ToJson";

export const RegisterService = async (user, setErr, navigate) => {
  try {
    const res = await Api.post("/register", user);


    toast.success(res.data.message || "Registration successful!", {
      style: {
        width: "400px",
        height: "100px",
        fontSize: "16px",
      },
    });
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
    toast.success(res.data.message || "Login successful!", {
      style: {
        width: "500px",
        height: "100px",
        fontSize: "16px",
      },
    });
    setTimeout(() => {
      navigate(res.data.redirect_to);
    }, 1000);
  } catch (err) {
    HandleErr(err, setErr);
  }
};
