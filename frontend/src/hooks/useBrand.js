// bring in our React hooks
import { useEffect, useState } from "react";

// get our backend API URL
const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3025/api";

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
                const response = await fetch(
                    `${API_URL}/brands/${encodeURIComponent(slug)}`,
                    { signal: controller.signal }
                );

                if (response.status === 404) {
                    setNotFound(true);
                    return;
                }

                if (!response.ok) {
                    throw new Error("Unable to retrieve fashion house history.");
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setBrand(data);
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

        fetchBrand();

        // cancel our request when the page changes
        return () => controller.abort();
    }, [slug, retryCount]);

    // allow our users to retry a failed request
    const retry = () => setRetryCount((count) => count + 1);

    return { brand, loading, error, notFound, retry };
}

// make our custom hook available to other files
export default useBrand;
