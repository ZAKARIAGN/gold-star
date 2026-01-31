import React, { useState } from "react";
import Input from "../../Components/Input";
import { RegisterService } from "../../Services/AuthService";
import ErrMsg from "../../Components/ErrMsg";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [userData, setUserData] = useState({
    f_name: "",
    l_name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setErr({})
      await RegisterService(userData, setErr,navigate);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center px-4">
      <div className="bg-[#0f0f0f] border border-[var(--borderColor)] rounded-2xl w-full max-w-md p-8 shadow-xl">
        <h1
          className="text-3xl font-bold text-center text-[var(--titleColor)] mb-2"
          style={{ fontFamily: "ZenithaClassic, sans-serif" }}
        >
          L'étoile d'Or
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Créez votre compte pour continuer
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-between gap-5">
            <div className="flex flex-col gap-2">
              <Input
                type="text"
                name="f_name"
                value={userData.f_name}
                onChange={handleChange}
                placeholder="Prénom"
                LabelName="Prénom"
              />
              <ErrMsg msg={err.f_name?.[0]} />
            </div>
            <div className="flex flex-col gap-2">
              <Input
                type="text"
                name="l_name"
                value={userData.l_name}
                onChange={handleChange}
                placeholder="Nom"
                LabelName="Nom"
              />
              <ErrMsg msg={err.l_name?.[0]} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {" "}
            <Input
              type="email"
              name="email"
              value={userData.email}
              onChange={handleChange}
              placeholder="Email"
              LabelName="Email"
            />
            <ErrMsg msg={err.email?.[0]} />
          </div>
          <div className="flex flex-col gap-2">
            {" "}
            <Input
              type="tel"
              name="phone"
              value={userData.phone}
              onChange={handleChange}
              placeholder="Téléphone"
              LabelName="Téléphone"
            />
            <ErrMsg msg={err.phone?.[0]} />
          </div>

          <div className="flex flex-col gap-2">
            {" "}
            <Input
              type="password"
              name="password"
              value={userData.password}
              onChange={handleChange}
              placeholder="Mot de passe"
              LabelName="Mot de passe"
            />
            <ErrMsg msg={err.password?.[0]} />
          </div>

          <div className="flex flex-col gap-2">
            {" "}
            <Input
              type="password"
              name="password_confirmation"
              value={userData.password_confirmation}
              onChange={handleChange}
              placeholder="Confirmer le mot de passe"
              LabelName="Confirmation"
            />
            <ErrMsg msg={err.password_confirmation?.[0]} />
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
                Création...
              </div>
            ) : (
              "Créer mon compte"
            )}
          </button>
        </form>
        <p className="text-gray-400 mt-4 text-center">
          Déjà inscrit ?{" "}
          <Link to={"/login"} className="text-[var(--titleColor)]">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;