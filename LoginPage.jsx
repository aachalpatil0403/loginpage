import React from "react";
import Form from "./Form";
import Button from "./Button";

const LoginPage = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from--500 to-blue-700 px-2">
      <div className="flex flex-col md:flex-row bg-white rounded-[40px] overflow-hidden shadow-2xl w-full max-w-3xl">
        {/* Left Side - Sign In */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center">Sign In</h2>
          <p className="text-gray-500 text-xs md:text-sm mb-6 text-center">
            Use your email and password
          </p>
          <Form />
        </div>

        {/* Right Side - Sign Up */}
        <div className="w-full md:w-1/2 bg-gradient-to-r from--600 to-blue-700 text-white flex flex-col justify-center items-center p-8 md:p-10 rounded-t-[40px] md:rounded-t-none md:rounded-l-[80px]">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Hello User</h2>
          <p className="mb-6 text-center text-xs md:text-base">
            If you don't have an account
          </p>
          <Button text="SIGN UP" variant="outline" />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;