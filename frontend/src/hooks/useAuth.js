// bring in our React Context hook
import { useContext } from "react";

// bring in our authentication context
import AuthContext from "../context/AuthContext";

// create our reusable authentication hook
function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider."
        );
    }

    return context;
}

export default useAuth;
