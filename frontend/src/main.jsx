// bring in React and React DOM
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// bring in React Router and our authentication provider
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./context/AuthProvider";

// bring in our main component and global styles
import App from "./App.jsx";
import "./index.css";

// render our application with routing and authentication
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);
