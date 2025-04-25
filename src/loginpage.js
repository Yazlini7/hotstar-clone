import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (phone === "9003646986") {
      navigate("/profile");
    } else {
      alert("Please enter the correct 10-digit mobile number");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white relative">
      <div className="bg-[#13151A] rounded-lg shadow-md w-full max-w-3xl p-6 flex flex-col h-[470px] relative z-10">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">
            Login or sign up to continue
          </h2>
          <p className="text-xl mt-2">
            Scan QR code or enter phone number to login
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center flex-1">
          
          <div className="flex-1 flex flex-col items-center">
            <img src="./images/image.png" alt="QR Code" className="w-40 h-[180px]" />
            <p className="text-sm text-center mt-2 text-white/80">
              Use Camera App to Scan QR
            </p>
            <p className="text-xs text-center mt-1 text-white/60">
              Click on the link generated to <br />
              redirect to JioHotstar mobile app
            </p>
          </div>

          
          <div className="mx-6 hidden md:block h-40 w-px bg-white/20" />

          
          <div className="flex-1 w-full max-w-sm mt-6 md:mt-0">
            <div className="flex items-center bg-[#1D1F23] rounded-md overflow-hidden h-[50px]">
              <span className="px-3 text-white/70">+91</span>
              <input
                type="tel"
                className="flex-1 px-3 py-2 bg-transparent focus:outline-none text-white"
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <button
              onClick={handleLogin}
              className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md text-sm font-semibold"
            >
              Continue
            </button>

            <p className="text-xs text-white/50 mt-3 text-center md:text-left">
              By proceeding you confirm that you are above 18 years of age and agree to the{" "}
              <a href="#" className="text-blue-400 underline">Privacy Policy</a> &{" "}
              <a href="#" className="text-blue-400 underline">Terms of Use.</a>
            </p>

            <p className="text-xs text-blue-400 underline text-center mt-4 cursor-pointer">
              Having trouble logging in? Get Help
            </p>
          </div>
        </div>

        
        
      </div>
    </div>
  );
};

export default LoginPage;
