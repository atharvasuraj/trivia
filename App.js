import React from "react"
import StartingPage from "./StartingPage"
import QuestionsPage from "./QuestionsPage"

export default function App(){
    const [startQuiz,setStartQuiz] = React.useState(false)
    const [checkAns, setCheckAns] = React.useState(false)
    const [allQuestions, setAllQuestions] = React.useState([])
    
    
    React.useEffect(() => {
        fetch("https://opentdb.com/api.php?amount=5&type=multiple")
            .then(res => res.json())
            .then(data => setAllQuestions(data.results))
    }, [])
    
    
    function handleStartClick(){
        setStartQuiz(prevStartQuiz => !prevStartQuiz)
    }
    
    // function handleOptionClick(questioniD) {
    //     setAllQuestions(prevArrQuestions => {
    //         return prevArrQuestions.map((question) => {
    //             return question.question === questioniD ? {...question, isClicked: true} : question
    //         })
    //     })
    // }
    function handleOptionClick(questionId) {
    setAllQuestions(prevArrQuestions => {
        return prevArrQuestions.map((question) => {
            return question.question === questionId 
                ? Object.assign({}, question, { isClicked: true }) 
                : question;
        });
    });
}
    
    function handleCheckClick(){
        setCheckAns(prevCheckAns => !prevCheckAns)
    }
    
    function handlePlayClick(){
        setStartQuiz(false)
        setCheckAns(false)
        fetch("https://opentdb.com/api.php?amount=5&type=multiple")
            .then(res => res.json())
            .then(data => setAllQuestions(data.results))
    }
    
    return(
        <div className="entire-page">
            {!startQuiz &&
                <StartingPage handleStartClick={handleStartClick}/>}
            {startQuiz &&
                <QuestionsPage  handleOptionClick={handleOptionClick}    allQuestions ={allQuestions} handleCheckClick={handleCheckClick} checkAns={checkAns} handlePlayClick={handlePlayClick}
                />}
        </div>
    )
} 