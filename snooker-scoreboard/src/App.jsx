import { useState, useEffect } from "react";
import "./App.css";

function App() {

const [p1,setP1] = useState(0)
const [p2,setP2] = useState(0)
const [turn,setTurn] = useState(1)
const [history,setHistory] = useState([])
const [time,setTime] = useState(0)
const [running,setRunning] = useState(false)

useEffect(()=>{

let interval

if(running){
interval = setInterval(()=>{
setTime(t => t + 1)
},1000)
}

return ()=> clearInterval(interval)

},[running])

const startTimer = ()=> setRunning(true)
const pauseTimer = ()=> setRunning(false)

const resetTimer = ()=>{
setRunning(false)
setTime(0)
}

const score = (ball,points)=>{

const shot = {turn,points,ball}
setHistory([...history,shot])

if(turn===1) setP1(p1+points)
else setP2(p2+points)

}

const switchTurn = ()=>{
setTurn(turn===1?2:1)
}

const undo = ()=>{

if(history.length===0) return

const last = history[history.length-1]

if(last.turn===1) setP1(p1-last.points)
else setP2(p2-last.points)

setHistory(history.slice(0,-1))

}

const resetFrame = ()=>{
setP1(0)
setP2(0)
setHistory([])
}

const minutes = String(Math.floor(time/60)).padStart(2,"0")
const seconds = String(time%60).padStart(2,"0")

return (

<div className="container">

<h1>🎱 Snooker Scoreboard</h1>

<div className="top-section">

<div className={`player ${turn === 1 ? "active" : ""}`}>
<h2>Player 1</h2>
<h1>{p1}</h1>
</div>

<div className="timer-box">

<h2>Frame Timer</h2>
<h1>{minutes}:{seconds}</h1>

<div className="timer-buttons">
<button onClick={startTimer}>Start</button>
<button onClick={pauseTimer}>Pause</button>
<button onClick={resetTimer}>Reset</button>
</div>

</div>

<div className={`player ${turn === 2 ? "active" : ""}`}>
<h2>Player 2</h2>
<h1>{p2}</h1>
</div>

</div>

<h3>Turn: Player {turn}</h3>

<div className="balls">

<div className="ball red" onClick={()=>score("red",1)}></div>
<div className="ball yellow" onClick={()=>score("yellow",2)}></div>
<div className="ball green" onClick={()=>score("green",3)}></div>
<div className="ball brown" onClick={()=>score("brown",4)}></div>
<div className="ball blue" onClick={()=>score("blue",5)}></div>
<div className="ball pink" onClick={()=>score("pink",6)}></div>
<div className="ball black" onClick={()=>score("black",7)}></div>

</div>

<div className="buttons">
<button onClick={switchTurn}>Switch Turn</button>
<button onClick={undo}>Undo</button>
<button onClick={resetFrame}>Reset Frame</button>
</div>

</div>

)

}

export default App