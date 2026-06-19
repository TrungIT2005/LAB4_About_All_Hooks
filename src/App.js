import React, { useState } from "react";
import Quiz from "./Quiz";
import QuizContext from "./QuizContext";

function App() {

    const [score, setScore] = useState(0);

    return (
        <QuizContext.Provider
            value={{
                score,
                setScore
            }}
        >
            <Quiz />
        </QuizContext.Provider>
    );
}

export default App;