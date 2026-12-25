
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, LogOut, Sprout } from "lucide-react";
import API from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await API.get("profile/");
        setUser(response.data);

      } catch (error) {
        console.error(
          "Profile error:",
          error.response?.data || error
        );

        // Invalid or expired token
        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await API.post("logout/");
    } catch (error) {
      console.error("Logout API error:", error.response?.data || error);
    } finally {
      // Clear local session even if the server is unavailable
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8eee4]">
        <p className="text-[#579b2a]">
          Loading your profile...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8eee4]">
        <p className="text-[#756858]">
          Unable to load profile.
        </p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#c9b9a8] bg-[url('/sprout-hero.jpg')] bg-cover bg-center px-4 py-8">

      <div className="w-full max-w-[480px] rounded-[28px] bg-[#fff2e8] p-8 shadow-2xl sm:p-12">

        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#e5f2d9] text-[#57a91d]">
            <Sprout size={42} />
          </div>

          <h1 className="mt-5 font-serif text-3xl font-bold text-[#57a91d]">
            Sprout
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-[#302a20]">
            Your Profile
          </h2>

          <p className="mt-2 text-sm text-[#8d8173]">
            Welcome back! Keep growing.
          </p>

        </div>

        <div className="mt-9 space-y-5">

          <div className="flex items-center gap-4 rounded-xl bg-white p-4">
            <User className="text-[#579b2a]" />

            <div>
              <p className="text-xs text-[#8d8173]">
                Username
              </p>

              <p className="mt-1 font-semibold text-[#302a20]">
                {user.username}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl bg-white p-4">
            <Mail className="text-[#579b2a]" />

            <div>
              <p className="text-xs text-[#8d8173]">
                Email Address
              </p>

              <p className="mt-1 break-all font-semibold text-[#302a20]">
                {user.email}
              </p>
            </div>
          </div>

        </div>

        <button
          onClick={handleLogout}
          className="mt-9 flex h-[50px] w-full items-center justify-center gap-3 rounded-xl bg-[#57a91d] text-white transition hover:bg-[#438b14]"
        >
          <LogOut size={19} />
          Logout
        </button>

      </div>
    </main>
  );
}

export default Profile;
