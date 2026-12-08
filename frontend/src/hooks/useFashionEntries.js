// bring in our React hooks
import { useEffect, useState } from "react";

// bring in our authentication hook and API service
import useAuth from "./useAuth";
import api from "../services/api";

// manage our challenge's fashion entries
function useFashionEntries(challengeId) {
    const { token, logout } = useAuth();

    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    const endpoint = `/challenges/${challengeId}/entries`;

    // retrieve our fashion entries
    useEffect(() => {
        if (!token || !challengeId) return;

        const controller = new AbortController();

        async function fetchEntries() {
            setLoading(true);
            setEntries([]);
            setError("");

            try {
                const data = await api.get(endpoint, {
                    token,
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setEntries(data);
                }
            } catch (error) {
                if (controller.signal.aborted) return;

                if (error.status === 401) logout();

                setError(error.message);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchEntries();

        return () => controller.abort();
    }, [challengeId, endpoint, token, logout, retryCount]);

    // reuse our submission and error handling
    async function performAction(action) {
        setSubmitting(true);
        setError("");

        try {
            return await action();
        } catch (error) {
            if (error.status === 401) logout();

            setError(error.message);

            return null;
        } finally {
            setSubmitting(false);
        }
    }

    async function createEntry(values) {
        const data = await performAction(() =>
            api.post(endpoint, values, { token })
        );

        if (data?.fashionEntry) {
            setEntries((previous) => [
                ...previous,
                data.fashionEntry
            ]);
        }

        return data;
    }

    async function updateEntry(id, values) {
        const data = await performAction(() =>
            api.put(`${endpoint}/${id}`, values, { token })
        );

        if (data?.fashionEntry) {
            setEntries((previous) =>
                previous.map((entry) =>
                    entry._id === id ? data.fashionEntry : entry
                )
            );
        }

        return data;
    }

    async function deleteEntry(id) {
        const data = await performAction(() =>
            api.delete(`${endpoint}/${id}`, { token })
        );

        if (data) {
            setEntries((previous) =>
                previous.filter((entry) => entry._id !== id)
            );
        }

        return data;
    }

    function retry() {
        setRetryCount((previous) => previous + 1);
    }

    return {
        entries,
        loading,
        submitting,
        error,
        retry,
        createEntry,
        updateEntry,
        deleteEntry
    };
}

export default useFashionEntries;
