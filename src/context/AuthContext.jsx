import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { login as loginRequest } from "../services/authService";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const isAuthenticated = user !== null && token !== null;
    const isAdmin = isAuthenticated && user.role === "ADMIN";
    async function login(username, password) {
        const result = await loginRequest(username, password);
        const decoded = jwtDecode(result.token);
        if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
            throw new Error("The authentication token has expired.");
        }
        const authenticatedUser = {
            username: decoded.sub,
            role: decoded.role,
            expiration: decoded.exp
        };
        setUser(authenticatedUser);
        setToken(result.token);
        return authenticatedUser;
    }
    function logout() {
        setUser(null);
        setToken(null);
    }
    const value = {
        user,
        token,
        isAuthenticated,
        isAdmin,
        login,
        logout
    };
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === null) {
        throw new Error(
            "useAuth must be used within an AuthProvider"
        );
    }
    return context}