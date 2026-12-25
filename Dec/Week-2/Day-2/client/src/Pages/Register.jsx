
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
} from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setErrors({});

    try {
      const response = await API.post("register/", formData);

      // Support common DRF token response formats
      let token = response.data.token || response.data.key;

      // If registration does not return a token,
      // log in using the newly registered credentials.
      if (!token) {
        const loginResponse = await API.post("login/", {
          username: formData.username,
          password: formData.password,
        });

        token = loginResponse.data.token || loginResponse.data.key;
      }

      if (!token) {
        throw new Error(
          "Account created, but no authentication token was returned."
        );
      }

      localStorage.setItem("token", token);

      navigate("/profile", { replace: true });

    } catch (error) {
      console.error("Registration error:", error.response?.data || error);

      if (error.response?.status === 400) {
        setErrors(error.response.data);
        setMessage("Please correct the errors below.");
      } else {
        setMessage(
          error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Registration failed."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const getError = (field) => {
    const error = errors[field];

    return Array.isArray(error)
      ? error.join(", ")
      : error || null;
  };

  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#b9a795] bg-[url('/sprout-hero.jpg')] bg-cover bg-center bg-no-repeat md:block">

      <div className="absolute inset-0 bg-[#5d4938]/[0.08]" />

      <section className="relative z-10 min-h-[250px] px-7 pt-8 md:absolute md:inset-y-0 md:left-0 md:w-[58%] md:px-[4.2%] md:pt-[45px]">

        <div className="flex items-center gap-2 text-[#fff8ed]">
          <span className="text-[29px]">✿</span>
          <span className="font-serif text-[30px] font-bold">
            Sprout
          </span>
        </div>

        <div className="mt-10 md:absolute md:left-[4.2%] md:top-[24%]">
          <h1 className="text-[clamp(2.5rem,4.5vw,3.7rem)] font-extrabold leading-[1.08] tracking-[-2px] text-[#fffaf2]">
            Every big thing
            <br />
            starts small.
          </h1>

          <p className="mt-7 text-lg text-white md:text-[21px]">
            Log in and continue growing.
          </p>
        </div>
      </section>

      <section className="relative z-10 flex w-full justify-center px-4 pb-8 md:absolute md:inset-y-0 md:right-[4.2%] md:w-[450px] md:max-w-[42vw] md:items-center md:px-0">

        <div className="w-full max-w-[450px] rounded-[27px] bg-[#fff2e8] px-7 py-9 shadow-xl sm:px-10 md:px-[50px] md:py-[50px]">

          <div className="text-center">
            <h2 className="text-[27px] font-medium text-[#302a20]">
              Create your account
            </h2>

            <p className="mt-3 text-sm text-[#8d8173]">
              Start your journey with Sprout
            </p>
          </div>

          {message && (
            <p className="mt-5 text-center text-sm text-red-600">
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-9">

            <label className="mb-3 block text-sm">
              Username
            </label>

            <div className="mb-2 flex h-[49px] items-center gap-3 rounded-xl bg-white px-4">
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
            {getError("username") && (
              <p className="mb-2 text-xs text-red-600">
                {getError("username")}
              </p>
            )}

            <label className="mb-3 mt-6 block text-sm">
              Email address
            </label>

            <div className="mb-2 flex h-[49px] items-center gap-3 rounded-xl bg-white px-4">
              <Mail size={19} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            {getError("email") && (
              <p className="mb-2 text-xs text-red-600">
                {getError("email")}
              </p>
            )}

            <label className="mb-3 mt-6 block text-sm">
              Password
            </label>

            <div className="flex h-[49px] items-center gap-3 rounded-xl bg-white px-4">
              <Lock size={19} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create your password"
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
            {getError("password") && (
              <p className="mt-2 text-xs text-red-600">
                {getError("password")}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-8 h-[49px] w-full rounded-xl bg-[#57a91d] text-white transition hover:bg-[#438b14] disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Sign up"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-sm text-[#8b8175]">
            <span className="h-px flex-1 bg-[#c9b9a8]" />
            or
            <span className="h-px flex-1 bg-[#c9b9a8]" />
          </div>

          <button
            type="button"
            className="flex h-[49px] w-full items-center justify-center gap-3 rounded-xl bg-white text-sm"
            onClick={() => alert("Google login is not configured yet.")}
          >
            <span className="text-xl font-bold text-blue-500">G</span>
            Continue with Google
          </button>

          <p className="mt-7 text-center text-xs text-[#51483d]">
            Already have an account?
            <Link to="/login" className="ml-1 font-semibold text-[#57a91d]">
              Log in
            </Link>
          </p>

        </div>
      </section>
    </main>
  );
};

export default Register;
