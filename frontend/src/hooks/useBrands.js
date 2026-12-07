// bring in our React hooks
import { useEffect, useState } from "react";

// bring in our centralized API service
import api from "../services/api";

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
export default useBrands;
