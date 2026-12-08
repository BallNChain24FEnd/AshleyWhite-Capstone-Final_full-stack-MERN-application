// bring in our React hooks
import { useCallback, useEffect, useState } from "react";

// bring in our context and API service
import AuthContext from "./AuthContext";
import api from "../services/api";

const TOKEN_KEY = "coutureCultureToken";

// retrieve our JWT expiration time
function getExpiration(token) {
    try {
        const payload = token.split(".")[1];
        const decoded = atob(
            payload.replace(/-/g, "+").replace(/_/g, "/")
        );

        return Number(JSON.parse(decoded).exp) * 1000;
    } catch {
        return 0;
    }
}

// create our authentication provider
function AuthProvider({ children }) {
    const [token, setToken] = useState(
        () => localStorage.getItem(TOKEN_KEY) || ""
    );

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(token));
    const [error, setError] = useState("");

    // sign out our current user
    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken("");
        setUser(null);
        setLoading(false);
        setError("");
    }, []);

    // restore our authenticated session
    useEffect(() => {
        if (!token) return;

        const controller = new AbortController();

        async function restoreSession() {
            try {
                const data = await api.get("/users/me", {
                    token,
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setUser(data);
                    setError("");
                }
            } catch (error) {
                if (controller.signal.aborted) return;

                if ([401, 404].includes(error.status)) {
                    logout();
                } else {
                    setUser(null);
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        restoreSession();

        return () => controller.abort();
    }, [token, logout]);

    // sign out when our JWT expires
    useEffect(() => {
        if (!token) return;

        const remaining = getExpiration(token) - Date.now();

        const timer = setTimeout(
            logout,
            Number.isFinite(remaining)
                ? Math.max(0, remaining)
                : 0
        );

        return () => clearTimeout(timer);
    }, [token, logout]);

    // save our authenticated user and JWT
    function saveSession(data) {
        if (!data?.token || !data?.user) {
            throw new Error("Invalid login response.");
        }

        localStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
        setUser(data.user);
        setLoading(false);
        setError("");
    }

    // register a new user
    async function register(credentials) {
        return api.post("/users/register", credentials);
    }

    // sign in an existing user
    async function login(credentials) {
        const data = await api.post("/users/login", credentials);

        saveSession(data);

        return data.user;
    }

    // share our authentication state
    const value = {
        user,
        token,
        loading,
        error,
        isAuthenticated: Boolean(user && token),
        register,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// make our provider available to other files
export default AuthProvider;
