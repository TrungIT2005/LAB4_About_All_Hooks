import React, { useState, useEffect, useContext } from "react";
import QuizContext from "./QuizContext";

function Quiz() {

    const { score, setScore } = useContext(QuizContext);

    const [questions, setQuestions] = useState([]);

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [selectedAnswer, setSelectedAnswer] = useState("");

    const [quizFinished, setQuizFinished] = useState(false);

    useEffect(() => {

        const quizData = [
            {
                question: "What is ReactJS?",
                answers: [
                    "A JavaScript library for building user interfaces",
                    "A programming language",
                    "A database management system"
                ],
                correctAnswer:
                    "A JavaScript library for building user interfaces"
            },
            {
                question: "What is JSX?",
                answers: [
                    "A programming language",
                    "A file format",
                    "A syntax extension for JavaScript"
                ],
                correctAnswer:
                    "A syntax extension for JavaScript"
            }
        ];

        setQuestions(quizData);

    }, []);

    const handleNext = () => {

        if (selectedAnswer === "") {
            alert("Please choose an answer!");
            return;
        }

        if (
            selectedAnswer ===
            questions[currentQuestion].correctAnswer
        ) {
            setScore(score + 1);
        }

        setSelectedAnswer("");

        if (currentQuestion < questions.length - 1) {

            setCurrentQuestion(currentQuestion + 1);

        } else {

            setQuizFinished(true);

        }
    };

    if (questions.length === 0) {
        return <h2>Loading...</h2>;
    }

    if (quizFinished) {

        return (

            <div style={{ padding: "30px" }}>

                <h1 style={{ color: "red" }}>
                    Quiz Completed!
                </h1>

                <h2>
                    Your score: {score}
                </h2>

            </div>

        );
    }

    return (

        <div style={{ padding: "30px" }}>

            <h1>
                Question {currentQuestion + 1}
            </h1>

            <h3>
                {questions[currentQuestion].question}
            </h3>

            {
                questions[currentQuestion].answers.map(
                    (answer, index) => (

                        <div key={index}>

                            <label>

                                <input
                                    type="radio"
                                    name="answer"
                                    value={answer}
                                    checked={
                                        selectedAnswer === answer
                                    }
                                    onChange={(e) =>
                                        setSelectedAnswer(
                                            e.target.value
                                        )
                                    }
                                />

                                {" "}
                                {answer}

                            </label>

                            <br />
                            <br />

                        </div>

                    )
                )
            }

            <button onClick={handleNext}>
                Next
            </button>

        </div>

    );
}

export default Quiz;