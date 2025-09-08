import React from "react"

export default function Questions(props){
    const question = props.question
    const incorrect_answers = question.incorrect_answers
    const correct_answer = question.correct_answer
    const countCorrect = props.countCorrect
    const setCountCorrect = props.setCountCorrect
    
    function insertRandomly(arr, value ) {
        const randomIndex = Math.floor(Math.random() * (arr.length + 1));
        
        arr.splice(randomIndex, 0, value);
        
        return arr;
    }
    const newArr = insertRandomly(incorrect_answers,correct_answer)
    const newObj = newArr.map((value) => {
        return {ans : value , isClicked: false}
    })
    // function handleOptionClick(ans){
    //     if(ans === correct_answer)
    //     {
    //         setCountCorrect(prevCount => prevCount + 1)
    //     }
    //     setArrObj(prevObj => {
    //     return prevObj.map(obj => ({
    //         ...obj,
    //         isClicked: obj.ans === ans
    //     }));
    // });
    // }
    function handleOptionClick(ans) {
    if (ans === correct_answer) {
        setCountCorrect(prevCount => prevCount + 1);
    }
    
    setArrObj(prevObj => {
        return prevObj.map(obj => 
            obj.ans === ans 
                ? Object.assign({}, obj, { isClicked: true }) 
                : Object.assign({}, obj, { isClicked: false })
        );
    });
}
    
    
    const [arrObj,setArrObj]=React.useState(newObj)
    const checkAns=props.checkAns
    const optEle = arrObj.map((obj) => {
        const styles = {
        backgroundColor: checkAns
            ? obj.ans === correct_answer
                ? "#94D7A2"
                : obj.isClicked
                ? "#F8BCBC"
                : "#F5F7FB"
            : undefined 
    }
        return(
                <h4
                    className={!checkAns && obj.isClicked ? "option-clicked" : "option"} 
                    style={styles}
                    onClick={() => handleOptionClick(obj.ans)}
                    
                >
                    {decodeHtml(obj.ans)}
                </h4>
            )
    })
    
    
    function decodeHtml(htmlString) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlString, 'text/html');
        return doc.documentElement.textContent;
    }
      
    return(
        <div className="question-content">
            <h2 className="question">{decodeHtml(question.question)}</h2>
            <div className="question-options">
                {optEle}
            </div> 
            <hr className="hr-style"/>
        </div>
    )
}