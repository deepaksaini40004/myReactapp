import React from 'react'
import { useState,useEffect } from 'react'

const Timer = () => {
    const [count,setCount]=useState(0);
    const[isRunning ,setIsRunning]=useState(false);

    useEffect(()=>{
        if(!isRunning){
            return
        }
        const Time =setInterval(()=>{
            setCount((preCount)=>preCount+1);
            console.log(preCount)
        },1000)
        return()=>{
            clearInterval(Time)
        }
    },[isRunning])
  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick={()=>setIsRunning(true)} disabled={isRunning}>Start</button>
      <button onClick={()=>setIsRunning(true)}>Continue</button>
      <button onClick={()=>setIsRunning(false)} disabled={!isRunning}>Stop</button>
      <button onClick={()=>{setCount(0),setIsRunning(false)}}>Reset</button>
    </div>
  )
}

export default Timer
