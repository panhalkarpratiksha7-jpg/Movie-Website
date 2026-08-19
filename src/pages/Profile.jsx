import { useEffect, useState } from "react";
import { User, Mail, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(savedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#050505] px-4 pt-28 text-white">

      <div className="mx-auto max-w-2xl">

        <h1 className="text-3xl font-bold">
          My Account
        </h1>

        <p className="mt-2 text-gray-400">
          Manage your CineVerse account
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-8">

          {/* Profile Icon */}
          <div className="flex items-center gap-5 border-b border-white/10 pb-6">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-600">
              <User size={35} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                {user.name}
              </h2>

              <p className="text-gray-400">
                CineVerse Member
              </p>
            </div>

          </div>

          {/* Details */}
          <div className="mt-6 space-y-5">

            <div className="flex items-center gap-4 rounded-lg bg-black/30 p-4">
              <User className="text-red-500" />

              <div>
                <p className="text-xs text-gray-500">
                  Name
                </p>

                <p className="font-medium">
                  {user.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-lg bg-black/30 p-4">
              <Mail className="text-red-500" />

              <div>
                <p className="text-xs text-gray-500">
                  Email
                </p>

                <p className="font-medium">
                  {user.email}
                </p>
              </div>
            </div>

          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 py-3 font-semibold hover:bg-red-700"
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>

      </div>

    </div>
  );
};

export default Profile;