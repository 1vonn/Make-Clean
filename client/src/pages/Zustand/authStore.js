import { create } from 'zustand';

const useAuthStore = create((set) => ({
    token: localStorage.getItem("token") || null,
    isLoggedIn: JSON.parse(localStorage.getItem("isLoggedIn")) || false,
    role: localStorage.getItem("role") || "",
    userId: localStorage.getItem("userId") || null, // Store User ID

    setAuth: ({ token, role, userId}) => {
        console.log("Setting Auth: ", { token, role });  // Debugging
        set({ token, isLoggedIn: true, role, userId });
        localStorage.setItem("token", token);
        localStorage.setItem("isLoggedIn", JSON.stringify(true));
        localStorage.setItem("role", role);
        localStorage.setItem("userId", userId); // Save User ID
    },

    logout: () => {
        console.log("Logging out");
        set({ token: null, isLoggedIn: false, role: "" });
        localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");

    },
}));

export default useAuthStore;
