// bring in our React hooks
import { useEffect, useState } from "react";

// get our backend API URL
const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3025/api";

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
                const response = await fetch(`${API_URL}/brands`, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Unable to retrieve fashion houses.");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Unexpected brand data received.");
                }

                setBrands(data);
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
