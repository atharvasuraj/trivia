import React from "react"
import Questions from "./Questions"

export default function QuestionsPage(props){
    const [countCorrect, setCountCorrect] = React.useState(0)
    const questions =  props.allQuestions.map((question) => {
        return <Questions  checkAns={props.checkAns} question={question} handleOptionClick={props.handleOptionClick} countCorrect={countCorrect} setCountCorrect={setCountCorrect} />
    })
    return(
        <div className="all-questions">
            <img src="./images/blob2.png" className="next-blob-2"/>
            {questions}
            {!props.checkAns &&<div className="check-answer" onClick={props.handleCheckClick}>Check answers</div>}
            {props.checkAns && 
                <div className="check-page-bottom">
                    <div className="count-correct">You got {countCorrect}/5 correct answers</div>
                    <div className="play-button" onClick={props.handlePlayClick}>Play again</div>
                </div>
            }
            <img src="./images/blob1.png" className="next-blob-1"/>
        </div>
    )
}    