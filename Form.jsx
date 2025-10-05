import React, { useState } from "react";
import Button from "./Button";

const Form = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace this with your real sign-in logic
    if (email && password) {
      alert(`Signed in as: ${email}`);
    } else {
      alert("Please enter both email and password.");
    }
  };

  return (
    <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="text-right">
        <a href="#" className="text-sm text-gray-500 hover:underline">
          Forgot password?
        </a>
      </div>

      <Button text="SIGN IN" type="submit" variant="primary" />
    </form>
  );
};

export default Form;