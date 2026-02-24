import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex p-4 bg-gray-900">

      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-emerald-600 to-teal-700">
        <div className="text-center text-white px-10">
          <h1 className="text-4xl font-bold mb-4">Welcome Back 👋</h1>
          <p className="text-lg text-emerald-100">
            Login to access your dashboard and manage your account.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6">
        <div className="w-full max-w-md backdrop-blur-lg bg-white/5 border border-white/10 p-10 rounded-2xl shadow-2xl">

          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Login
          </h2>

          <form className="flex flex-col gap-5">

            <input
              type="email"
              placeholder="Email address"
              className="w-full px-5 py-3 rounded-xl bg-transparent border border-gray-400 text-white placeholder-gray-300 outline-none focus:border-emerald-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-5 py-3 rounded-xl bg-transparent border border-gray-400 text-white placeholder-gray-300 outline-none focus:border-emerald-500"
            />

            <button
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition duration-300"
            >
              Sign In
            </button>

          </form>

          <p className="text-gray-400 text-sm text-center mt-6">
            Don’t have an account?{" "}
            <span className="text-emerald-500 cursor-pointer hover:underline">
              Register
            </span>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Login;
