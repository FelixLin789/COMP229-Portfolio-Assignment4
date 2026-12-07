import { createContext, useContext, useState } from "react";
import {
    authApi,
    clearStoredAuth,
    getStoredAuth,
    saveStoredAuth,
} from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [auth, setAuth] = useState(() => getStoredAuth());

    const signin = async (credentials) => {
        const data = await authApi.signin(credentials);
        const nextAuth = { token: data.token, user: data.user };
        saveStoredAuth(nextAuth);
        setAuth(nextAuth);
        return data;
    };

    const signup = async (userData) => {
        return authApi.signup(userData);
    };

    const signout = async () => {
        try {
            await authApi.signout();
        } catch {
            // 即使后端清 cookie 请求异常，也保证前端本地登出
        } finally {
            clearStoredAuth();
            setAuth(null);
        }
    };

    const value = {
        user: auth?.user ?? null,
        token: auth?.token ?? null,
        isAuthenticated: Boolean(auth?.token && auth?.user),
        isAdmin: auth?.user?.role === "admin",
        signin,
        signup,
        signout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside an AuthProvider");
    }
    return context;
}