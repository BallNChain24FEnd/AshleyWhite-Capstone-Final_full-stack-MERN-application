// get our backend API URL
const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:3025/api"
).replace(/\/+$/, "");

// create our reusable API request function
async function request(endpoint, options = {}) {
    const {
        method = "GET",
        body,
        token,
        signal
    } = options;

    const headers = {
        Accept: "application/json"
    };

    // include our JSON headers when sending data
    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    // include our JWT for protected requests
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal
    });

    // retrieve our response data
    const data = await response.json().catch(() => null);

    // handle unsuccessful API responses
    if (!response.ok) {
        const error = new Error(
            data?.message || `Request failed (${response.status}).`
        );

        error.status = response.status;
        throw error;
    }

    return data;
}

// create our reusable HTTP methods
const api = {
    get: (endpoint, options = {}) =>
        request(endpoint, { ...options, method: "GET" }),

    post: (endpoint, body, options = {}) =>
        request(endpoint, { ...options, method: "POST", body }),

    put: (endpoint, body, options = {}) =>
        request(endpoint, { ...options, method: "PUT", body }),

    patch: (endpoint, body, options = {}) =>
        request(endpoint, { ...options, method: "PATCH", body }),

    delete: (endpoint, options = {}) =>
        request(endpoint, { ...options, method: "DELETE" })
};

// make our API service available to other files
export default api;
