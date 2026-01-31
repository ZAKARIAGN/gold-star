import { toast } from "react-toastify";
import { HandleErr } from "../Components/HAndleErr";
import { ToJson } from "../Components/ToJson";
import Api from "./api";

export const GetAllProducts = async (setErr) => {
  try {
    const res = await Api.get("/products");
    let data = ToJson(res);
    return data.products;
  } catch (err) {
    HandleErr(err, setErr);
  }
};

export const AddProduct = async (product, setErr, onClose) => {
  try {
    const res = await Api.post("/products", product);
    let data = ToJson(res);
    toast.success(data.message || "Registration successful!", {
      style: {
        width: "400px",
        height: "100px",
        fontSize: "16px",
      },
    });

    onClose();
  } catch (err) {
    HandleErr(err, setErr);
  }
};



export const DeleteProduct = async (productID,setErr)=>{
  try{
    const res = await Api.delete(`/products/${productID}`) 
    let data = ToJson(res)
    toast.success(data.message, {
      style: {
        width: "400px",
        height: "100px",
        fontSize: "16px",
      },
    });
  }catch(err){
    HandleErr(err,setErr)
  }
}


export const UpdateProduct = async (product, setErr, onClose) => {
  try {
    const res = await Api.put(`/products/${product.id}`, product);
    let data = ToJson(res);
    toast.success(data.message || "Updating successful!", {
      style: {
        width: "400px",
        height: "100px",
        fontSize: "16px",
      },
    });

    onClose();
  } catch (err) {
    HandleErr(err, setErr);
  }
};


export const SearchProduct = async(query,setErr)=>{
  try{
    const res = await Api.get(`/products/search?q=${query}`);
    let data = ToJson(res);
    return data.products
    }catch(err){
      HandleErr(err,setErr)
    }
}
