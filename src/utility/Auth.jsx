/* ================= USERS ================= */
export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

/* ================= LOGIN ================= */
export const getLoggedInUserId = () => localStorage.getItem("loggedInUserId");

export const setLoggedInUserId = (id) => {
  localStorage.setItem("loggedInUserId", id);
  // 🔔 notify app
  window.dispatchEvent(new Event("auth-change"));
};

export const getLoggedInUser = () => {
  const users = getUsers();
  const id = getLoggedInUserId();
  return users.find((u) => u.id === id);
};

/* ================= UPDATE PROFILE ================= */
export const updateLoggedInUser = (updatedData) => {
  const users = getUsers();
  const id = getLoggedInUserId();

  const updatedUsers = users.map((u) =>
    u.id === id ? { ...u, ...updatedData } : u
  );

  saveUsers(updatedUsers);

  // 🔔 notify Header & other components
  window.dispatchEvent(new Event("auth-change"));
};

/* ================= LOGOUT ================= */
export const logout = () => {
  localStorage.removeItem("loggedInUserId");
  window.dispatchEvent(new Event("auth-change"));
};
