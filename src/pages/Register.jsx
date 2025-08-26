import React, { useState } from "react";
import { Link } from "react-router-dom";
import register from "../assets/register.webp";
import { GiConsoleController } from "react-icons/gi";

const Register = () => {
  const [email, setEmail] = useState("");
  const [names, setNames] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("User Details", {email, names, password})
    
  }

  return (
    <div className="flex">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12">
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-lg border border-gray-300 shadow-sm">
          <div className="flex justify-center mb-6">
            <h2 className="text-xl font-medium"> PulsePoint</h2>
          </div>
          <h2 className="text-2xl font-bold text-center mb-6">Hey there 👋🏻</h2>
          <p className="text-center mb-6">
            Enter your username and password to Login
          </p>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Name</label>
            <input
              type="text"
              onChange={(event) => setNames(event.target.value)}
              value={names}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Enter your email address"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              onChange={(event) => setEmail(event.target.value)}
              value={email}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Enter your email address"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">password</label>
            <input
              type="password"
              onChange={(event) => setPassword(event.target.value)}
              value={password}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Register
          </button>
          <p className="mt-6 text-center text-sm">
            Don't have an account?
            <Link to="/register" className="text-blue-500">
              {" "}
              Sign Up
            </Link>
          </p>
        </form>
      </div>

      <div className="hidden md:block w-1/2 bg-gray-800">
        <div className="h-full flex flex-col justify-center items-center">
          <img
            src={register}
            alt="Login to account"
            className="h-[750px] w-full object-cover "
          />
        </div>
      </div>
    </div>
  );
};

export default Register;
