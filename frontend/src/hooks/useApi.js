import { useEffect, useState } from "react";
import api from "../services/api";
import useAuth from "./useAuth";

// Share loading, retry and cancellation logic across API requests.
function useRequest(path, { token, logout, enabled = true, reset = false,
    listError = "", details = false, handleNotFound = false,
    reportUnauthorized = false, resetList = false, initial = null } = {}) {
    const [data, setData] = useState(initial);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notFound, setNotFound] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        if (!enabled) return;
        const controller = new AbortController();
        const options = { signal: controller.signal, ...(token ? { token } : {}) };

        async function fetchData() {
            setLoading(true);
            setError("");
            setNotFound(false);
            if (reset) setData(resetList ? [] : null);

            try {
                let result;
                if (details) {
                    const [competition, voting] = await Promise.all([
                        api.get(path, options),
                        api.get(`${path}/results`, options)
                    ]);
                    result = { ...competition, results: voting.results };
                } else {
                    result = await api.get(path, options);
                }
                if (listError && !Array.isArray(result)) {
                    throw new Error(listError);
                }
                if (!controller.signal.aborted) setData(result);
            } catch (error) {
                if (controller.signal.aborted) return;
                if (logout && error.status === 401) {
                    logout();
                    if (!reportUnauthorized) return;
                }
                if (handleNotFound && error.status === 404) setNotFound(true);
                else setError(error.message);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        fetchData();
        return () => controller.abort();
    }, [path, token, logout, enabled, reset, listError, details,
        handleNotFound, reportUnauthorized, resetList, retryCount]);

    const retry = () => setRetryCount(count => count + 1);
    return { data, setData, loading, error, setError, notFound, retry };
}

// Share submission and authentication error handling for CRUD actions.
function useActions(token, logout, setError) {
    const [submitting, setSubmitting] = useState(false);

    async function performAction(action) {
        setSubmitting(true);
        setError("");
        try {
            return await action({ token });
        } catch (error) {
            if (error.status === 401) logout();
            setError(error.message);
            return null;
        } finally {
            setSubmitting(false);
        }
    }
    return { submitting, performAction };
}

export function useBrand(slug) {
    const { data: brand, loading, error, notFound, retry } = useRequest(
        `/brands/${encodeURIComponent(slug)}`, { reset: true, handleNotFound: true }
    );
    return { brand, loading, error, notFound, retry };
}

export function useBrands() {
    const { data: brands, loading, error, retry } = useRequest("/brands", {
        initial: [], listError: "Unexpected brand data received."
    });
    return { brands, loading, error, retry };
}

export function useChallenge(id) {
    const { token, logout } = useAuth();
    const { data: challenge, setData: setChallenge, loading, error, retry } =
        useRequest(`/challenges/${encodeURIComponent(id)}`, {
            token, logout, enabled: Boolean(token && id), reset: true
        });
    return { challenge, setChallenge, loading, error, retry };
}

export function useChallenges() {
    const { token, logout } = useAuth();
    const { data: challenges, loading, error, retry } = useRequest("/challenges", {
        token, logout, enabled: Boolean(token), initial: [],
        listError: "Unexpected challenge data received."
    });
    return { challenges, loading, error, retry };
}

export function useChallengeActions() {
    const { token, logout } = useAuth();
    const [error, setError] = useState("");
    const { submitting, performAction } = useActions(token, logout, setError);

    function createChallenge(values) {
        return performAction(options => api.post("/challenges", values, options));
    }
    function updateChallenge(id, values) {
        return performAction(options => api.put(`/challenges/${id}`, values, options));
    }
    function deleteChallenge(id) {
        return performAction(options => api.delete(`/challenges/${id}`, options));
    }
    return { createChallenge, updateChallenge, deleteChallenge, submitting, error };
}

// Retrieve the public directory or a competition with its voting results.
export function useCompetitions(id = "") {
    const { data, loading, error, retry } = useRequest(
        id ? `/competitions/${id}` : "/competitions", { details: Boolean(id) }
    );
    return {
        competitions: Array.isArray(data) ? data : [],
        competition: data?.competition ?? null,
        entries: data?.fashionEntries ?? [],
        results: data?.results ?? [],
        loading, error, retry
    };
}

// Keep fashion entry state synchronized after successful CRUD requests.
export function useFashionEntries(challengeId) {
    const { token, logout } = useAuth();
    const endpoint = `/challenges/${challengeId}/entries`;
    const { data: entries, setData: setEntries, loading, error, setError, retry } =
        useRequest(endpoint, {
            token, logout, enabled: Boolean(token && challengeId),
            initial: [], reset: true, resetList: true, reportUnauthorized: true
        });
    const { submitting, performAction } = useActions(token, logout, setError);

    async function createEntry(values) {
        const data = await performAction(options => api.post(endpoint, values, options));
        if (data?.fashionEntry) {
            setEntries(previous => [...previous, data.fashionEntry]);
        }
        return data;
    }
    async function updateEntry(id, values) {
        const data = await performAction(options => api.put(`${endpoint}/${id}`, values, options));
        if (data?.fashionEntry) {
            setEntries(previous => previous.map(entry =>
                entry._id === id ? data.fashionEntry : entry
            ));
        }
        return data;
    }
    async function deleteEntry(id) {
        const data = await performAction(options => api.delete(`${endpoint}/${id}`, options));
        if (data) setEntries(previous => previous.filter(entry => entry._id !== id));
        return data;
    }
    return { entries, loading, submitting, error, retry, createEntry, updateEntry, deleteEntry };
}
