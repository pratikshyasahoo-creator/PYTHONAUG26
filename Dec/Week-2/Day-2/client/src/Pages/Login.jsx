
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await API.post("login/", formData);

      const token = response.data.token || response.data.key;

      if (!token) {
        throw new Error("Authentication token was not returned.");
      }

      localStorage.setItem("token", token);

      navigate("/profile", { replace: true });

    } catch (error) {
      console.error("Login error:", error.response?.data || error);

      setError(
        error.response?.data?.detail ||
        error.response?.data?.non_field_errors?.[0] ||
        "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[#c9b9a8] bg-[url('/sprout-hero.jpg')] bg-cover bg-center px-4 py-8">

      <div className="absolute inset-0 bg-black/10" />

      <div className="relative z-10 w-full max-w-[450px] rounded-[27px] bg-[#fff2e8] px-8 py-12 shadow-2xl sm:px-12">

        <div className="mb-8 text-center">
          <h1 className="font-serif text-3xl font-bold text-[#57a91d]">
            ✿ Sprout
          </h1>

          <h2 className="mt-7 text-2xl font-semibold text-[#302a20]">
            Welcome back!
          </h2>

          <p className="mt-3 text-sm text-[#8d8173]">
            Log in and continue growing.
          </p>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          <label className="mb-3 block text-sm">
            Username
          </label>

          <div className="mb-6 flex h-[50px] items-center gap-3 rounded-xl bg-white px-4">
            <User size={19} />

            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <label className="mb-3 block text-sm">
            Password
          </label>

          <div className="flex h-[50px] items-center gap-3 rounded-xl bg-white px-4">
            <Lock size={19} />

            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full bg-transparent text-sm outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 h-[50px] w-full rounded-xl bg-[#57a91d] text-white transition hover:bg-[#438b14] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

        </form>

        <p className="mt-7 text-center text-sm text-[#51483d]">
          Don't have an account?

          <Link
            to="/register"
            className="ml-1 font-semibold text-[#57a91d]"
          >
            Sign up
          </Link>
        </p>

      </div>
    </main>
  );
}

export default Login;
