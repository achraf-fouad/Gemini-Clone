import { createContext, useEffect } from "react";
import main from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

    const onSent = async (prompt) => {
        await main(prompt);
    }

    useEffect(() => {
        // Runs only once when component mounts
        onSent("What is react js");
    }, []);

    const contextValue = {
        onSent,
    }

    return(
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )

};

export default ContextProvider;