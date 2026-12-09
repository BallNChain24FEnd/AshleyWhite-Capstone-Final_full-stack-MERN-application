import { useEffect, useState } from "react";
import api from "../services/api";
import useAuth from "./useAuth";

// bring in our React hooks

// bring in our centralized API service

// create our individual brand data hook
function useBrand(slug) {
    const [brand, setBrand] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notFound, setNotFound] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    // retrieve our selected fashion house
    useEffect(() => {
        const controller = new AbortController();

        async function fetchBrand() {
            setLoading(true);
            setBrand(null);
            setError("");
            setNotFound(false);

            try {
                const data = await api.get(
                    `/brands/${encodeURIComponent(slug)}`,
                    { signal: controller.signal }
                );

                if (!controller.signal.aborted) {
                    setBrand(data);
                }
            } catch (error) {
                if (controller.signal.aborted) return;

                if (error.status === 404) {
                    setNotFound(true);
                } else {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchBrand();

        // cancel our request when the page changes
        return () => controller.abort();
    }, [slug, retryCount]);

    // allow our users to retry a failed request
    const retry = () => setRetryCount((count) => count + 1);

    return { brand, loading, error, notFound, retry };
}

// make our custom hook available to other files
export { useBrand };

// bring in our React hooks

// bring in our centralized API service

// create our custom brand data hook
function useBrands() {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    // retrieve our fashion houses from the backend
    useEffect(() => {
        const controller = new AbortController();

        async function fetchBrands() {
            setLoading(true);
            setError("");

            try {
                const data = await api.get("/brands", {
                    signal: controller.signal
                });

                if (!Array.isArray(data)) {
                    throw new Error("Unexpected brand data received.");
                }

                if (!controller.signal.aborted) {
                    setBrands(data);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchBrands();

        // cancel our request when the component unmounts
        return () => controller.abort();
    }, [retryCount]);

    // allow our users to retry a failed request
    const retry = () => setRetryCount((count) => count + 1);

    return { brands, loading, error, retry };
}

// make our custom hook available to other files
export { useBrands };

// bring in our React hooks

// bring in our authentication hook and API service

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

export { useChallenge };

// bring in our React hook

// bring in our authentication hook and API service

// manage our challenge CRUD operations
function useChallengeActions() {
    const { token, logout } = useAuth();

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    // reuse our request handling
    async function performAction(action) {
        setSubmitting(true);
        setError("");

        try {
            return await action();
        } catch (error) {
            if (error.status === 401) {
                logout();
            }

            setError(error.message);

            return null;
        } finally {
            setSubmitting(false);
        }
    }

    // create a new challenge
    function createChallenge(values) {
        return performAction(() =>
            api.post("/challenges", values, { token })
        );
    }

    // update an existing challenge
    function updateChallenge(id, values) {
        return performAction(() =>
            api.put(`/challenges/${id}`, values, { token })
        );
    }

    // delete an existing challenge
    function deleteChallenge(id) {
        return performAction(() =>
            api.delete(`/challenges/${id}`, { token })
        );
    }

    return {
        createChallenge,
        updateChallenge,
        deleteChallenge,
        submitting,
        error
    };
}

export { useChallengeActions };

// bring in our React hooks

// bring in our authentication hook and API service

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

export { useChallenges };

// bring in our React hooks and API service

// retrieve our public competition data
function useCompetitions(id = "") {
    const [competitions, setCompetitions] = useState([]);
    const [competition, setCompetition] = useState(null);
    const [entries, setEntries] = useState([]);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchCompetitions() {
            setLoading(true);
            setError("");

            try {
                const options = {
                    signal: controller.signal
                };

                if (id) {
                    // retrieve our competition and voting results
                    const [details, voting] = await Promise.all([
                        api.get(`/competitions/${id}`, options),
                        api.get(`/competitions/${id}/results`, options)
                    ]);

                    if (!controller.signal.aborted) {
                        setCompetition(details.competition);
                        setEntries(details.fashionEntries);
                        setResults(voting.results);
                    }
                } else {
                    const data = await api.get(
                        "/competitions",
                        options
                    );

                    if (!controller.signal.aborted) {
                        setCompetitions(data);
                    }
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchCompetitions();

        return () => controller.abort();
    }, [id, retryCount]);

    function retry() {
        setRetryCount((previous) => previous + 1);
    }

    return {
        competitions,
        competition,
        entries,
        results,
        loading,
        error,
        retry
    };
}

export { useCompetitions };

// bring in our React hooks

// bring in our authentication hook and API service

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

export { useFashionEntries };
