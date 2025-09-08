import React from "react"

export default function StartingPage(props){
    return(<div>
                    <img src="./images/blob2.png" className="start-blob-2"/>
                    <div className="start-page-content">
                        <h1 className="quiz-head">Quizzical</h1>
                        <h4 className="quiz-desc">
                            Hey there! You are fortunately the lucky one! Answer  this General Knowledge Quiz to see how smart you are.
                        </h4>
                        <h3 className="start-quiz" onClick={props.handleStartClick}>Start Quiz</h3>
                    </div>
                    <img src="./images/blob1.png" className="start-blob-1"/>
    </div>)
}