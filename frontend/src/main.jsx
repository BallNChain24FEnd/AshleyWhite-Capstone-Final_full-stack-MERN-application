// bring in React and React DOM
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// bring in our main component and global styles
import App from "./App.jsx";
import "./index.css";

// render our React application to the page
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
