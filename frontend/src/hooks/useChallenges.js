// bring in our React hooks
import { useEffect, useState } from "react";

// bring in our authentication hook and API service
import useAuth from "./useAuth";
import api from "../services/api";

// retrieve our user's fashion challenges
function useChallenges() {
    const { token, logout } = useAuth();

    const [challenges, setChallenges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        if (!token) return;

        const controller = new AbortController();

        async function fetchChallenges() {
            setLoading(true);
            setError("");

            try {
                const data = await api.get("/challenges", {
                    token,
                    signal: controller.signal
                });

                if (!Array.isArray(data)) {
                    throw new Error("Unexpected challenge data received.");
                }

                if (!controller.signal.aborted) {
                    setChallenges(data);
                }
            } catch (error) {
                if (controller.signal.aborted) return;

                // sign out if our session is no longer valid
                if (error.status === 401) {
                    logout();
                    return;
                }

                setError(error.message);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchChallenges();

        return () => controller.abort();
    }, [token, retryCount, logout]);

    // allow our user to retry a failed request
    function retry() {
        setRetryCount((previous) => previous + 1);
    }

    return {
        challenges,
        loading,
        error,
        retry
    };
}

export default useChallenges;
