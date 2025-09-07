export const User = {
  me: async () => ({ full_name: "Demo User", email: "demo@example.com", is_premium: false }),
  loginWithRedirect: (url) => console.log("Login redirect:", url),
  logout: () => console.log("Logout"),
  updateMyUserData: (data) => console.log("Update user:", data),
};
