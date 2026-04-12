import React, { useState } from "react";
import { LoginService } from "../../Services/AuthService";
import ErrMsg from "../../Components/ErrMsg";
import Input from "../../Components/Input";
import { Link, useNavigate } from "react-router-dom";
// Nafs l-import dyal l-background bach t-bqa l-vibe wa7da
import bg from "../../assets/img/Gemini_Generated_Image_yvxutpyvxutpyvxu.png";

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
    <div className="h-screen w-full flex items-center justify-center p-4 relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">

      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 animate-[slowZoom_20s_infinite_alternate]"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/95 backdrop-blur-[2px]"></div>
      </div>


      <div className="absolute top-20 right-20 w-40 h-40 border border-[#D4AF37]/10 rounded-full animate-[pulse_5s_infinite] pointer-events-none"></div>

      <div className="relative w-full max-w-[450px] bg-black/60 backdrop-blur-3xl border border-[#D4AF37]/20 rounded-t-[14rem] rounded-b-[3rem] p-10 md:p-14 shadow-[0_0_100px_rgba(0,0,0,1)] ring-1 ring-[#D4AF37]/10 animate-in fade-in zoom-in duration-1000">

        <div className="flex justify-center mb-8">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-[#D4AF37] rotate-45 animate-[spin_25s_linear_infinite]"></div>
            <div className="absolute inset-2 border border-[#D4AF37]/30 -rotate-12"></div>
            <span className="relative text-[#D4AF37] font-serif text-3xl font-black italic drop-shadow-[0_0_15px_rgba(212,175,55,0.7)]">E</span>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif text-white tracking-[0.2em] leading-none uppercase">
            Connexion
          </h1>
          <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.5em] mt-4 opacity-80">Ravis de vous revoir</p>
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent mx-auto mt-6"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-[#D4AF37] font-black uppercase tracking-[0.2em] ml-1 opacity-70">Identifiant Email</label>
            <Input
              type="email"
              name="email"
              value={userData.email}
              onChange={handleChange}
              placeholder="votre@prestige.ma"
              className="w-full bg-white/[0.03] border-white/10 text-white py-4 px-6 rounded-2xl focus:border-[#D4AF37] focus:bg-white/[0.05] transition-all text-sm placeholder:text-gray-800 outline-none"
            />
            <ErrMsg msg={err.email?.[0]} />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-[10px] text-[#D4AF37] font-black uppercase tracking-[0.2em] opacity-70">Mot de Passe</label>
              <a href="#" className="text-[9px] font-bold text-[#D4AF37] hover:text-white transition-colors uppercase tracking-widest">Oublié ?</a>
            </div>
            <Input
              type="password"
              name="password"
              value={userData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-white/[0.03] border-white/10 text-white py-4 px-6 rounded-2xl focus:border-[#D4AF37] focus:bg-white/[0.05] transition-all text-sm outline-none"
            />
            <ErrMsg msg={err.password?.[0]} />
            <ErrMsg msg={err.incorrect?.[0]} />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full group relative mt-4 overflow-hidden rounded-2xl p-[1px] bg-gradient-to-r from-[#8B6508] via-[#FFD700] to-[#8B6508] transition-transform duration-300 hover:scale-[1.02]"
          >
            <div className="relative bg-[#0A0A0A] group-hover:bg-transparent py-4 transition-all duration-500 rounded-2xl flex items-center justify-center">
              {loading ? (
                <div className="w-6 h-6 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span className="text-[#D4AF37] group-hover:text-black font-black uppercase tracking-[0.4em] text-[11px] transition-colors">Entrer au Palais</span>
              )}
            </div>
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-[10px] font-bold tracking-[0.2em] uppercase">
            Pas encore de titre ?{" "}
            <Link to="/register" className="text-[#D4AF37] ml-2 hover:text-white transition-all underline underline-offset-8 decoration-[#D4AF37]/30">
              S'inscrire
            </Link>
          </p>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-20 text-[#D4AF37] text-[8px] tracking-[1.2em] font-black uppercase pointer-events-none">
        Excellence Traditionnelle
      </div>
    </div>
  );
};

export default Login;