
import { useState } from "react";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
} from "lucide-react";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getError = (field) => {
    const error = errors[field];

    if (!error) return null;

    return Array.isArray(error)
      ? error.join(", ")
      : String(error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setErrors({});
    setSuccess(false);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/register/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      console.log("API Response:", data);

      if (response.status === 201 || response.status === 200) {
        const token = data.token || data.key;

        if (token) {
          localStorage.setItem("token", token);
        }

        setSuccess(true);

        setMessage(
          token
            ? "Registration successful! Welcome to Sprout."
            : "Account created, but no authentication token was returned."
        );

        setFormData({
          username: "",
          email: "",
          password: "",
        });
      } else {
        setErrors(data);
        setMessage(
          data.detail ||
          data.message ||
          "Registration failed. Please check your details."
        );
      }
    } catch (error) {
      console.error("Registration error:", error);
      setMessage(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="
        relative min-h-screen w-full overflow-hidden
        bg-[#b9a795]
        bg-[url('/sprout-hero.jpg')]
        bg-cover bg-center bg-no-repeat
        flex flex-col md:block
      "
    >

      {/* Background overlay */}
      <div className="absolute inset-0 bg-[#5d4938]/[0.08]" />

      {/* LEFT HERO SECTION */}
      <section
        className="
          relative z-10
          min-h-[330px] w-full
          px-7 pt-8
          md:absolute md:inset-y-0 md:left-0
          md:w-[58%] md:px-[4.2%] md:pt-[45px]
        "
      >

        {/* Logo */}
        <div className="flex items-center gap-2 text-[#fff8ed]">
          <span className="text-[29px]">✿</span>

          <span className="font-serif text-[30px] font-bold tracking-tight">
            Sprout
          </span>
        </div>

        {/* Hero text */}
        <div
          className="
            mt-16 md:mt-0
            md:absolute md:left-[4.2%] md:top-[24%]
          "
        >
          <h1
            className="
              text-[clamp(2.5rem,4.5vw,3.7rem)]
              font-extrabold
              leading-[1.08]
              tracking-[-2px]
              text-[#fffaf2]
            "
          >
            Every big thing
            <br />
            starts small.
          </h1>

          <p className="mt-7 text-lg md:text-[21px] text-[#fffaf2]">
            Log in and continue growing.
          </p>
        </div>
      </section>

      {/* RIGHT REGISTER SECTION */}
      <section
        className="
          relative z-10
          flex w-full justify-center
          px-4 pb-8
          md:absolute md:inset-y-0 md:right-[4.2%]
          md:w-[450px] md:max-w-[42vw]
          md:items-center md:px-0 md:py-5
        "
      >

        <div
          className="
            w-full max-w-[450px]
            rounded-[27px]
            bg-[#fff2e8]
            px-7 py-9
            shadow-[0_15px_45px_rgba(55,39,25,0.13)]
            sm:px-10 sm:py-11
            md:px-[50px] md:py-[50px]
          "
        >

          {/* Card heading */}
          <div className="text-center">
            <h2 className="text-[27px] font-medium tracking-[-1px] text-[#302a20]">
              Create your account
            </h2>

            <p className="mt-3 text-[14px] text-[#8d8173]">
              Start your journey with Sprout
            </p>
          </div>

          {/* Status message */}
          {message && (
            <div
              className={`
                mt-6 rounded-lg px-3 py-3
                text-center text-xs
                ${
                  success
                    ? "bg-green-100 text-green-800"
                    : "bg-red-50 text-red-700"
                }
              `}
            >
              {message}
            </div>
          )}

          {/* Registration form */}
          <form onSubmit={handleSubmit} className="mt-9">

            {/* Username */}
            <div className="mb-6">
              <label className="mb-3 block text-[13px] font-medium text-[#302a20]">
                Username
              </label>

              <div className="flex h-[49px] items-center gap-3 rounded-[13px] border border-transparent bg-white px-4 transition focus-within:border-[#69a832] focus-within:ring-2 focus-within:ring-green-100">
                <User size={19} className="shrink-0 text-[#62594d]" />

                <input
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent text-[13px] text-[#302a20] outline-none placeholder:text-[#99938b]"
                />
              </div>

              {getError("username") && (
                <p className="mt-1 text-xs text-red-600">
                  {getError("username")}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="mb-6">
              <label className="mb-3 block text-[13px] font-medium text-[#302a20]">
                Email address
              </label>

              <div className="flex h-[49px] items-center gap-3 rounded-[13px] border border-transparent bg-white px-4 transition focus-within:border-[#69a832] focus-within:ring-2 focus-within:ring-green-100">
                <Mail size={19} className="shrink-0 text-[#62594d]" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent text-[13px] text-[#302a20] outline-none placeholder:text-[#99938b]"
                />
              </div>

              {getError("email") && (
                <p className="mt-1 text-xs text-red-600">
                  {getError("email")}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-3 block text-[13px] font-medium text-[#302a20]">
                Password
              </label>

              <div className="flex h-[49px] items-center gap-3 rounded-[13px] border border-transparent bg-white px-4 transition focus-within:border-[#69a832] focus-within:ring-2 focus-within:ring-green-100">
                <Lock size={19} className="shrink-0 text-[#62594d]" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full min-w-0 bg-transparent text-[13px] text-[#302a20] outline-none placeholder:text-[#99938b]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-[#716557]"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {getError("password") && (
                <p className="mt-1 text-xs text-red-600">
                  {getError("password")}
                </p>
              )}
            </div>

            {/* Other validation errors */}
            {getError("non_field_errors") && (
              <p className="mt-2 text-xs text-red-600">
                {getError("non_field_errors")}
              </p>
            )}

            {/* Signup button */}
            <button
              type="submit"
              disabled={loading}
              className="
                mt-8 h-[49px] w-full
                rounded-[13px]
                bg-[#57a91d]
                text-[15px] font-medium text-white
                transition duration-300
                hover:bg-[#438b14]
                hover:shadow-lg
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {loading ? "Creating account..." : "Sign up"}
            </button>

          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4 text-[13px] text-[#8b8175]">
            <span className="h-px flex-1 bg-[#c9b9a8]" />
            or
            <span className="h-px flex-1 bg-[#c9b9a8]" />
          </div>

          {/* Google button */}
          <button
            type="button"
            onClick={() =>
              alert("Google authentication is not configured yet.")
            }
            className="
              flex h-[49px] w-full
              items-center justify-center gap-3
              rounded-[13px] bg-white
              text-[13px] text-[#302a20]
              transition hover:bg-[#fafafa]
            "
          >
            <span className="bg-gradient-to-r from-blue-500 via-green-500 to-red-500 bg-clip-text text-[23px] font-bold text-transparent">
              G
            </span>

            Continue with Google
          </button>

          {/* Login link */}
          <p className="mt-7 text-center text-[12px] text-[#51483d]">
            Already have an account?

            <a
              href="/login"
              className="ml-1 font-semibold text-[#57a91d] hover:underline"
            >
              Log in
            </a>
          </p>

        </div>
      </section>

    </main>
  );
}

export default Register;
