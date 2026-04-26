import React, { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail = () => {

  // Always send cookies with request (for auth)
  axios.defaults.withCredentials = true;

  // Get backend + user functions from Context
  const { backendUrl, getUserData, userData} = useContext(AppContext);

  const navigate = useNavigate();

  // Store references of all 6 OTP input boxes
  const inputRefs = useRef([]);

  // Loading state to prevent double submit
  const [loading, setLoading] = useState(false);

  // Move focus to NEXT input when user types a digit
  const handleInput = (e, index) => {
    // If input has value AND next input exists → move focus
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Move focus BACK when Backspace pressed on empty input
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Handle FULL OTP paste (example: user pastes 123456)
  const handlePaste = (e) => {
    e.preventDefault(); // Stop browser default paste

    const paste = e.clipboardData.getData('text').trim(); // Get clipboard text & remove spaces

    // Allow only digits (security)
    if (!/^\d+$/.test(paste)) return;     //  So /^\d+$/ means: The string must contain ONLY digits from start to end
                                           //   .test(paste)   Checks whether the pasted text matches the pattern.

    // Fill OTP digits into inputs

// Take only first 6 characters from pasted text (OTP length)      Then convert string → array of individual digits
const digits = paste.slice(0, 6).split('');

// Loop through each digit and fill it into corresponding OTP input box
digits.forEach((char, index) => {
  // Check if that input exists (safety check to avoid errors)
  if (inputRefs.current[index]) {
    // Manually set the value of input (like user typed it)
    inputRefs.current[index].value = char;
  }
});

    // Focus last filled input
    inputRefs.current[Math.min(paste.length, 6) - 1]?.focus();
  };

  // Submit OTP for verification
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Convert all input values → array → string
    const otpArray = inputRefs.current.map(input => input.value);
    const otp = otpArray.join('');

    // Validate full OTP entered
    if (otp.length !== 6) {
      toast.error("Please enter complete OTP");
      return;
    }

    try {
      setLoading(true);

      // Send OTP to backend
      const { data } = await axios.post(
        backendUrl + '/api/v1/verify-email',
        { otp },
        { timeout: 5000 }
      );

      if (data.success) {
        toast.success(data.message);

        // Refresh user data (account becomes verified)
        await getUserData();

        navigate('/MainDashboard');
      } else {
        console.log("i am the error of email comp")
        toast.error(data.message);
      }

    } catch (error) {
      console.log("Error in EmailVerify");
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };



// useEffect(() => {
//   // If user is logged in AND user data is loaded
//   // AND email is already verified → redirect to Home page
//   if (isLoggedin && userData && userData.isAccountVerified) {
//     navigate('/');
//   }
// }, [isLoggedin, userData]); 
// // Effect runs whenever login state OR userData changes


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">

      {/* Main Card */}
      <div className="max-w-md w-full bg-white border border-gray-100 rounded-3xl p-8 shadow-2xl shadow-gray-200/50">

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Verify your email
        </h2>

        <p className="text-gray-500 text-sm mb-8">
          Enter the 6-digit code sent to your email.
        </p>

        <form onSubmit={onSubmitHandler} className="space-y-6">

          {/* OTP INPUT BOXES */}
          <div className="flex justify-between" onPaste={handlePaste}>
            {Array(6).fill(0).map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                required
                autoFocus={index === 0}
                inputMode="numeric"
                autoComplete="one-time-code"
                className="h-12 w-12 bg-gray-100 border border-gray-300 text-center rounded-md focus:border-black focus:bg-white"

                // Store each input DOM element in ref array
                ref={(el) => (inputRefs.current[index] = el)}

                // Move forward when typing
                onInput={(e) => handleInput(e, index)}

                // Move backward on backspace
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>

          {/* VERIFY BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-white font-bold bg-gradient-to-b from-gray-800 to-black hover:from-black hover:to-black transition"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        {/* Resend link (future feature) */}
        <div className="mt-6 text-center">
          <button  className="text-xs text-gray-400 hover:text-gray-600">
            Didn't receive a code? Resend
          </button>
        </div>

      </div>
    </div>
  );
};

export default VerifyEmail;

