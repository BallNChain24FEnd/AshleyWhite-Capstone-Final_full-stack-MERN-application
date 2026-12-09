// bring in our React hooks and API service
import { useEffect, useState } from "react";
import api from "../services/api";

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

export default useCompetitions;
