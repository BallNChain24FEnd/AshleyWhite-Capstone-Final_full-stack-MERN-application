// bring in React and React DOM
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// bring in React Router
import { BrowserRouter } from "react-router-dom";

// bring in our main component and global styles
import App from "./App.jsx";
import "./index.css";

// render our React application with routing
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>
);
