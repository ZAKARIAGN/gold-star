import React, { useState } from "react";
import Input from "../../Components/Input";
import { RegisterService } from "../../Services/AuthService";
import ErrMsg from "../../Components/ErrMsg";
import { Link, useNavigate } from "react-router-dom";
// Correct import (bla curly braces bach t-use-iha ka path)
import bg from "../../assets/img/Gemini_Generated_Image_yvxutpyvxutpyvxu.png";

const Register = () => {
  const [userData, setUserData] = useState({
    f_name: "", l_name: "", email: "", password: "", password_confirmation: "",
  });
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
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
      await RegisterService(userData, setErr, navigate);
    } catch (error) { console.log(error); }
    finally { setLoading(false); }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center p-4 relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 animate-[slowZoom_20s_infinite_alternate]"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/95 backdrop-blur-[2px]"></div>
      </div>


      <div className="absolute top-10 left-10 w-32 h-32 border border-[#D4AF37]/10 rounded-full animate-[pulse_4s_infinite] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 border border-[#D4AF37]/5 rounded-full animate-[pulse_6s_infinite] pointer-events-none"></div>

      <div className="relative w-full max-w-[480px] bg-black/60 backdrop-blur-3xl border border-[#D4AF37]/20 rounded-t-[14rem] rounded-b-[3rem] p-8 md:p-12 shadow-[0_0_100px_rgba(0,0,0,1)] ring-1 ring-[#D4AF37]/10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="flex justify-center mb-6">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-[#D4AF37] rotate-45 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-2 border border-[#D4AF37]/30 -rotate-12"></div>
            <span className="relative text-[#D4AF37] font-serif text-2xl font-black italic drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]">A</span>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif text-white tracking-[0.2em] leading-none uppercase">
            L'Étoile <span className="text-[#D4AF37] block text-xl italic font-light mt-2 tracking-[0.6em]">D'Or</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent mx-auto mt-5"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] text-[#D4AF37] font-black uppercase tracking-[0.2em] ml-1 opacity-70">Prénom</label>
              <Input
                type="text" name="f_name" value={userData.f_name} onChange={handleChange} placeholder="Omar"
                className="w-full bg-white/[0.03] border-white/10 text-white py-3 px-5 rounded-2xl focus:border-[#D4AF37] transition-all text-sm placeholder:text-gray-800"
              />
              <ErrMsg msg={err.f_name?.[0]} />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-[#D4AF37] font-black uppercase tracking-[0.2em] ml-1 opacity-70">Nom</label>
              <Input
                type="text" name="l_name" value={userData.l_name} onChange={handleChange} placeholder="Andalous"
                className="w-full bg-white/[0.03] border-white/10 text-white py-3 px-5 rounded-2xl focus:border-[#D4AF37] transition-all text-sm placeholder:text-gray-800"
              />
              <ErrMsg msg={err.l_name?.[0]} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-[#D4AF37] font-black uppercase tracking-[0.2em] ml-1 opacity-70">Email Royal</label>
            <Input
              type="email" name="email" value={userData.email} onChange={handleChange} placeholder="votre@prestige.ma"
              className="w-full bg-white/[0.03] border-white/10 text-white py-3 px-5 rounded-2xl focus:border-[#D4AF37] transition-all text-sm placeholder:text-gray-800"
            />
            <ErrMsg msg={err.email?.[0]} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] text-[#D4AF37] font-black uppercase tracking-[0.2em] ml-1 opacity-70">Secret</label>
              <Input
                type="password" name="password" value={userData.password} onChange={handleChange} placeholder="••••"
                className="w-full bg-white/[0.03] border-white/10 text-white py-3 px-5 rounded-2xl focus:border-[#D4AF37] transition-all text-sm"
              />
              <ErrMsg msg={err.password?.[0]} />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-[#D4AF37] font-black uppercase tracking-[0.2em] ml-1 opacity-70">Confirmation</label>
              <Input
                type="password" name="password_confirmation" value={userData.password_confirmation} onChange={handleChange} placeholder="••••"
                className="w-full bg-white/[0.03] border-white/10 text-white py-3 px-5 rounded-2xl focus:border-[#D4AF37] transition-all text-sm"
              />
            </div>
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full group relative mt-6 overflow-hidden rounded-2xl p-[1px] bg-gradient-to-r from-[#8B6508] via-[#FFD700] to-[#8B6508] transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="relative bg-[#0A0A0A] group-hover:bg-transparent py-4 transition-all duration-500 rounded-2xl flex items-center justify-center">
              {loading ? (
                <div className="w-5 h-5 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span className="text-[#D4AF37] group-hover:text-black font-black uppercase tracking-[0.4em] text-[10px] transition-colors">S'inscrire au Palais</span>
              )}
            </div>
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 text-[10px] font-bold tracking-[0.2em] uppercase">
          Membre de la cour ? 
          <Link to="/login" className="text-[#D4AF37] ml-2 hover:text-white transition-all underline underline-offset-8 decoration-[#D4AF37]/30">
            S'identifier
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;