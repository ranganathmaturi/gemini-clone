import { createContext } from "react";

// Kept in its own file so components can import it without tripping the
// react-refresh/only-export-components rule on the provider module.
export const Context = createContext(null);
