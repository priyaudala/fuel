// src/components/LoginForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);
    const navigate = useNavigate();

  const sendOtp = () => {
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate 6-digit OTP
    setGeneratedOtp(otp);
    setOtpSent(true);
    alert(`OTP sent to ${phone}: ${otp}`); // Simulating SMS
  };

  const verifyOtp = () => {
    if (enteredOtp === generatedOtp) {
    //   setLoginSuccess(true);
    // } else {
    //   alert("Invalid OTP. Please try again.");
    // }
    if (enteredOtp === generatedOtp) {
      navigate("/order-fuel");
    } else {
      alert("Invalid OTP. Please try again.");
    }
  };
  };


  return (
    <div className="flex bg-white shadow-lg rounded-lg overflow-hidden w-[90%] max-w-3xl">
      <div className="bg-blue-700 flex-1 flex items-center justify-center p-10">
        <div className="text-white text-6xl font-bold">U</div>
      </div>
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold text-gray-800">Welcome to FuelRescue</h2>
        <p className="text-sm text-gray-600 mb-6">Emergency Fuel Delivery</p>

        {!loginSuccess ? (
          <>
            <label htmlFor="phone" className="block text-gray-700 mb-2">
              Enter your phone number:
            </label>
            <input
              type="text"
              id="phone"
              placeholder="Enter 10-digit number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded mb-4"
              disabled={otpSent}
            />

            <div className="mb-4 flex items-start gap-2">
              <input type="checkbox" className="mt-1" defaultChecked />
              <p className="text-sm text-gray-600">
                I agree to FuelRescue{" "}
                <a className="text-blue-600" href="#">
                  Terms of Service
                </a>{" "}
                &{" "}
                <a className="text-blue-600" href="#">
                  Privacy Policy
                </a>
              </p>
            </div>

            {!otpSent ? (
              <button
                onClick={sendOtp}
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
              >
                Send OTP
              </button>
            ) : (
              <>
                <label htmlFor="otp" className="block text-gray-700 mt-4 mb-2">
                  Enter OTP:
                </label>
                <input
                  type="text"
                  id="otp"
                  placeholder="6-digit OTP"
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                  className="w-full border border-gray-300 px-4 py-2 rounded mb-4"
                />
                <button
                  onClick={verifyOtp}
                  className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
                >
                  Verify OTP
                </button>
              </>
            )}
          </>
        ) : (
          <div className="text-green-600 font-bold text-xl">
            ✅ Login Successful!
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
