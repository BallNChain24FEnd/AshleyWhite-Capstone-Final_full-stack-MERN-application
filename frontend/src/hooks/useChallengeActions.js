// bring in our React hook
import { useState } from "react";

// bring in our authentication hook and API service
import useAuth from "./useAuth";
import api from "../services/api";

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

export default useChallengeActions;
