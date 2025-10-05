import React from "react";

const Button = ({ text, onClick, type = "button", variant = "primary" }) => {
  const baseStyle =
    "rounded-full py-2 px-4 md:py-3 md:px-6 font-semibold transition w-full md:w-auto text-base md:text-lg";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-white text-white hover:bg-white hover:text-blue-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]}`}
    >
      {text}
    </button>
  );
};

export default Button;