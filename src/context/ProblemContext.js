import { createContext, useContext } from "react";

// 1. Khali Context banaya (dummy data ke sath taaki crash na ho)
export const ProblemContext = createContext({
    problems: [], 
    addProblem: (problem) => {},
    toggleStatus: (id) => {}
});

// 2. Provider yahi se export kar diya
export const ProblemProvider = ProblemContext.Provider;

// 3. Apna Custom Hook bana liya (Sabse important!)
export default function useProblem() {
    return useContext(ProblemContext);
}