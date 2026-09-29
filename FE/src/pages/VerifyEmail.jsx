import React, { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/Button';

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
      <div className="max-w-md w-full bg-white border border-gray-100 rounded-3xl p-8 shadow-xl shadow-gray-200/50 text-center">
        
        {/* Brainly Icon Badge */}
        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-100">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          Verify your email
        </h2>

        <p className="text-gray-500 text-xs mb-8">
          Enter the 6-digit verification code sent to your email address.
        </p>

        <form onSubmit={onSubmitHandler} className="space-y-6">
          {/* OTP INPUT BOXES */}
          <div className="flex justify-between gap-2" onPaste={handlePaste}>
            {Array(6).fill(0).map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                required
                autoFocus={index === 0}
                inputMode="numeric"
                autoComplete="one-time-code"
                className="h-12 w-11 sm:w-12 bg-gray-50 border border-gray-200 text-center text-lg font-bold text-gray-900 rounded-xl transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
                ref={(el) => (inputRefs.current[index] = el)}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>

          {/* VERIFY BUTTON */}
          <Button
            type="submit"
            variant="primary"
            text="Verify Email"
            fullwidth
            loading={loading}
          />
        </form>

        {/* Resend link */}
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => toast.info("OTP has been resent to your email.")}
            className="text-xs text-gray-400 hover:text-blue-600 font-medium transition"
          >
            Didn't receive a code? <span className="text-blue-600 font-semibold hover:underline">Resend</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default VerifyEmail;

