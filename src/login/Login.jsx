import React, { useState } from "react";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    alert(isLogin ? "Login Successful!" : "Sign Up Successful!");
  };

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-gray-100 px-4 py-10">

      <div className="w-full max-w-sm p-8 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl 
                      border border-black/20 transition-all duration-300">

        <h2 className="text-3xl font-extrabold text-center mb-6 text-black tracking-wide">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          
          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-black">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full px-4 py-2 border border-black rounded-xl 
                focus:outline-none focus:ring-2 focus:ring-black transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-black">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-black rounded-xl 
                focus:outline-none focus:ring-2 focus:ring-black transition-all"
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold mb-1 text-black">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full px-4 py-2 border border-black rounded-xl 
                  focus:outline-none focus:ring-2 focus:ring-black transition-all"
              />
            </div>
          )}

          {error && <p className="text-red-600 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 rounded-full bg-black text-white font-bold shadow-md 
              hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center mt-5 text-gray-700 text-sm">
          {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="font-bold text-black underline underline-offset-2"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
