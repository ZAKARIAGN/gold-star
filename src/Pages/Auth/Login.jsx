import React, {  useState } from "react";
import { LoginService } from "../../Services/AuthService";
import ErrMsg from "../../Components/ErrMsg";
import Input from "../../Components/Input";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState({});
  const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setErr({});
      await LoginService(userData, setErr, navigate);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center px-4">
      <div className="bg-[#0f0f0f] border border-[var(--borderColor)] rounded-2xl w-full max-w-md p-8 shadow-xl">
        <h1
          className="text-3xl font-bold text-center   text-[var(--titleColor)] mb-2"
          style={{ fontFamily: "ZenithaClassic, sans-serif" }}
        >
          L'étoile d'Or
        </h1>
        <p className="text-center text-gray-400 mb-8">Connexion</p>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              type="password"
              name="password"
              value={userData.password}
              onChange={handleChange}
              placeholder="Confirmer le mot de passe"
              LabelName="Confirmation"
            />
            <ErrMsg msg={err.password?.[0]} />
            <ErrMsg msg={err.incorrect?.[0]} />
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
              "Login"
            )}
          </button>
        </form>
        <p className="text-gray-400 mt-4 text-center">
          Pas encore de compte ?{" "}
          <Link to={"/register"} className="text-[var(--titleColor)]">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;