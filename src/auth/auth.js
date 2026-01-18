export const saveAuth = (token, role) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
};

export const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};

export const getRole = () => localStorage.getItem("role");
export const isLoggedIn = () => !!localStorage.getItem("token");
