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
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-sm p-6 bg-white rounded-2xl shadow-xl border border-black/20">

        <h2 className="text-2xl font-bold text-center text-black mb-4">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>

          <div>
            <label className="block text-sm font-semibold text-black mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-black/50 rounded-lg 
              text-black focus:ring-2 focus:ring-black outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-black mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-black/50 rounded-lg 
              text-black focus:ring-2 focus:ring-black outline-none transition-all"
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-black mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border border-black/50 rounded-lg 
                text-black focus:ring-2 focus:ring-black outline-none transition-all"
              />
            </div>
          )}

          {error && <p className="text-red-600 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 bg-black text-white rounded-xl font-semibold
            hover:bg-gray-900 transition-all shadow-md hover:shadow-xl"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-800 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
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
