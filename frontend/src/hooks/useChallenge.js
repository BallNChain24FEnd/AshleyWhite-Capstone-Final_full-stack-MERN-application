// bring in our React hooks
import { useEffect, useState } from "react";

// bring in our authentication hook and API service
import useAuth from "./useAuth";
import api from "../services/api";

// retrieve an individual fashion challenge
function useChallenge(id) {
    const { token, logout } = useAuth();

    const [challenge, setChallenge] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        if (!token || !id) return;

        const controller = new AbortController();

        async function fetchChallenge() {
            setLoading(true);
            setChallenge(null);
            setError("");

            try {
                const data = await api.get(
                    `/challenges/${encodeURIComponent(id)}`,
                    {
                        token,
                        signal: controller.signal
                    }
                );

                if (!controller.signal.aborted) {
                    setChallenge(data);
                }
            } catch (error) {
                if (controller.signal.aborted) return;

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

        fetchChallenge();

        return () => controller.abort();
    }, [id, token, retryCount, logout]);

    // retry our challenge request
    function retry() {
        setRetryCount((previous) => previous + 1);
    }

    return {
        challenge,
        setChallenge,
        loading,
        error,
        retry
    };
}

export default useChallenge;
