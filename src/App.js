import './App.css';
import { useState } from 'react';
function App() {
const [secretnumber]=useState(Math.floor(Math.random()*20)+1);
const [guess,setguess]=useState("");
const [message,setmessage]=useState("Start guessing");
const [score,setscore]=useState(20);
const [highscore,sethighscore]=useState(0);
const [isCorrect, setIsCorrect] = useState(false);
const [hasGuessed, setHasGuessed] = useState(false);
const [gameOver, setGameOver] = useState(false);
const[high,sethighvalue]=useState(false);
const checknumber=()=>{
    const num=Number(guess);
 setHasGuessed(true);
    if(num===secretnumber){
        setmessage("Correct number");
        setIsCorrect(true);
        if(score>highscore)
        {
            sethighscore(score);
        }
    }
    if(num>20)
    {
        sethighvalue(true);
        
    }
    else{
        setmessage(num>secretnumber?"Too high":"Too low");
        if(score>1)
        {
        setscore(score-1);
        }
        else{
            setscore(0);
            setmessage("Game Over");
          setGameOver(true);
        }
    }
};
  const resetgame = () => {
    setguess("");
    setscore(20);
    setmessage("Start guessing...");
    setIsCorrect(false);
     setHasGuessed(false);
    setGameOver(false);
    sethighvalue(false);
  };

  return (
    
    <div className={!hasGuessed?"App":isCorrect ? "correct" :"wrong"}>
        {gameOver&&(
            <>
            <div className="overlay"></div>
            <div className="gameover">
                <h1>Game Over!!</h1>
                <button onClick={resetgame}>Play Again  </button>
                </div>
                </>
        )}
        {high &&(
            <>
            <div className="overlay"></div>
             <div className="gameover">
               <h1>Number Should be less than 20!!</h1>
               <button onClick={()=>sethighvalue(false)}>Ok</button>
                </div>
            </>
        )}
     <div className="container" >
        <div className="head">
        <header>
           <input onClick={resetgame} type="submit" value="Again!" className="again" />
            <p >&lt; Between 1 and 20 &gt; </p>
        </header>
        </div>
        <div className="text">
            <h1 >Guess my  Number ?</h1>
            <div className="line">
            <hr />
            <input type="text"placeholder="?" value={isCorrect? secretnumber:"?"} />
            </div>
        </div>
        <div className="third-box">
            <div className="t">
            <button onClick={checknumber}>check</button>
            </div>
            <div className="in">
                <input type="number" min="0"max="20" value={guess} onChange={(e) => setguess(e.target.value)} />
            </div >
            <div className="left">
            <h2>{message}</h2>
            <h2>💯Score:{score}</h2>
            <h2>🏅Highscore:{highscore}</h2>
            </div>
        </div>   
    </div>
    </div>
  );
}

export default App;
