import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

/* ===== LocalStorage Helpers ===== */
const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];
const saveUsers = (users) =>
  localStorage.setItem("users", JSON.stringify(users));

const getLoggedInUserId = () => localStorage.getItem("loggedInUserId");
/* ================================= */

export default function EditProfile() {
  const [user, setUser] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const { register, handleSubmit, reset, watch } = useForm();

  /* ===== LOAD USER ===== */
  useEffect(() => {
    const userId = getLoggedInUserId();
    if (!userId) return;

    const users = getUsers();
    const found = users.find((u) => u.id === userId);

    if (found) {
      setUser(found);
      reset(found);
      setAvatarPreview(found.avatar || null);
    }
  }, [reset]);

  /* ===== UPDATE PROFILE ===== */
  const onProfileUpdate = (data) => {
    const users = getUsers();

    const updatedUsers = users.map((u) =>
      u.id === user.id
        ? {
            ...u,
            name: data.name,
            location: data.location,
            avatar: avatarPreview,
          }
        : u
    );

    saveUsers(updatedUsers);

    // 🔥 IMPORTANT: update local state also
    const updatedUser = updatedUsers.find((u) => u.id === user.id);
    setUser(updatedUser);

    // 🔥 NOTIFY HEADER (instant update)
    window.dispatchEvent(new Event("authChanged"));

    alert("Profile updated successfully");
  };

  /* ===== CHANGE PASSWORD ===== */
  const onChangePassword = (data) => {
    if (data.currentPassword !== user.password) {
      alert("Current password is incorrect");
      return;
    }

    if (data.newPassword.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    const users = getUsers();
    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, password: data.newPassword } : u
    );

    saveUsers(updatedUsers);
    alert("Password changed successfully");
  };

  /* ===== AVATAR PREVIEW ===== */
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  if (!user) return null;

  return (
    <section className="min-h-screen bg-[#0E0E10] px-4 py-16">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ================= EDIT PROFILE ================= */}
        <form
          onSubmit={handleSubmit(onProfileUpdate)}
          className="bg-[#141417]/80 border border-[#8B5CF6]/30 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-white">Edit Profile</h2>

          {/* Avatar */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-[#0E0E10] overflow-hidden border border-[#8B5CF6]/40">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#B5B5C0] text-sm">
                  No Image
                </div>
              )}
            </div>

            <input type="file" accept="image/*" onChange={handleAvatarChange} />
          </div>

          <input
            {...register("name")}
            placeholder="Full Name"
            className="auth-input"
          />

          <input
            value={user.email}
            disabled
            className="auth-input opacity-60 cursor-not-allowed"
          />

          <input
            value={user.phone}
            disabled
            className="auth-input opacity-60 cursor-not-allowed"
          />

          <select {...register("location")} className="auth-input">
            <option value="">Select Location</option>
            <option>Delhi</option>
            <option>Mumbai</option>
            <option>Bangalore</option>
          </select>

          <button className="auth-btn">Save Changes</button>
        </form>

        {/* ================= CHANGE PASSWORD ================= */}
        <form
          onSubmit={handleSubmit(onChangePassword)}
          className="bg-[#141417]/80 border border-[#8B5CF6]/30 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-white">Change Password</h2>

          <input
            type="password"
            {...register("currentPassword")}
            placeholder="Current Password"
            className="auth-input"
          />

          <input
            type="password"
            {...register("newPassword")}
            placeholder="New Password"
            className="auth-input"
          />

          <input
            type="password"
            {...register("confirmNewPassword", {
              validate: (v) =>
                v === watch("newPassword") || "Passwords do not match",
            })}
            placeholder="Confirm New Password"
            className="auth-input"
          />

          <button className="auth-btn">Update Password</button>
        </form>
      </div>
    </section>
  );
}
