// bring in Vite and the React plugin
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// configure our Vite application
export default defineConfig({
    plugins: [react()],

    // set our frontend development port
    server: {
        port: 5191,
        strictPort: true
    }
});