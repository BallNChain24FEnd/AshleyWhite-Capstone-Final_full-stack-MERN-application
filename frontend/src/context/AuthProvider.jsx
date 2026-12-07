// bring in our React hooks
import { useEffect, useState } from "react";

// bring in our context and API service
import AuthContext from "./AuthContext";
import api from "../services/api";

// set our application token storage key
const TOKEN_KEY = "coutureCultureToken";

// create our authentication provider
function AuthProvider({ children }) {
    const [token, setToken] = useState(
        () => localStorage.getItem(TOKEN_KEY) || ""
    );

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(token));
    const [error, setError] = useState("");

    // restore our user session when the application loads
    useEffect(() => {
        const controller = new AbortController();

        if (!token) {
            return () => controller.abort();
        }

        async function restoreSession() {
            try {
                const data = await api.get("/users/me", {
                    token,
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setUser(data);
                }
            } catch (error) {
                if (controller.signal.aborted) return;

                if ([401, 404].includes(error.status)) {
                    localStorage.removeItem(TOKEN_KEY);
                    setToken("");
                    setUser(null);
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
    }, [token]);

    // save our authenticated user and JWT
    function saveSession(data) {
        if (!data?.token || !data?.user) {
            throw new Error("Invalid login response.");
        }

        localStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
        setUser(data.user);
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

    // sign out our current user
    function logout() {
        localStorage.removeItem(TOKEN_KEY);
        setToken("");
        setUser(null);
        setLoading(false);
        setError("");
    }

    // share our authentication state with the application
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
