// bring in our React context hooks
import { createContext, useContext } from "react";

// create our shared music context
export const MusicContext = createContext(null);

// access our music context
function useMusic() {
    const context = useContext(MusicContext);

    if (!context) {
        throw new Error("useMusic must be used within MusicProvider.");
    }

    return context;
}

export default useMusic;
