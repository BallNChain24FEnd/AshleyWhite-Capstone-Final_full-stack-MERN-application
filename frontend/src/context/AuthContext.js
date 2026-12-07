// bring in our React Context function
import { createContext } from "react";

// create our global authentication context
const AuthContext = createContext(null);

// make our context available to other files
export default AuthContext;
