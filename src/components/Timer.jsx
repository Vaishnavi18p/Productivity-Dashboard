import {useState, useEffect } from "react";
import notificationSound from "../assets/notification.mp3";
function Timer()
{
    const[time,setTime]=useState(1500);//25 mins in seconds
    const[isRunning,setIsRunning]=useState(false);

    const audio = new Audio(notificationSound);

    useEffect(()=>{
    let interval;

    if(isRunning && time>0)
    {

        
        interval=setInterval(()=>
        {
            setTime((prev)=>prev-1);

        },1000)
    }

    //play sound whrn timer ends
    if(time ===0)
    {
        audio.play();
        setIsRunning(false);
    }

    return () => clearInterval(interval);
    
},[isRunning,time]);

//fomat time into mm:ss
const formatTime=()=>{
    const minutes=Math.floor(time/60);
    const seconds=time%60;
    return `${minutes}:${seconds <10 ? "0":"" }${seconds}`;

};

return (
    <div className="flex flex-col items-center mt-8">
        <h2>Pomodoro Timer</h2>

        <h1 className="text-6xl font-bold mb-6">{formatTime()}</h1>
        <div className="flex gap-4" >

        
            <button className="bg-blue-500 px-5 py-2 rounded-xl hover:bg-blue-600 transition" onClick={()=>setIsRunning(true)}>Start</button>
            <button className="bg-blue-500 px-5 py-2 rounded-xl hover:bg-blue-600 transition"onClick={()=>setIsRunning(false)}>Pause</button>
            <button className="bg-blue-500 px-5 py-2 rounded-xl hover:bg-blue-600 transition"onClick={()=>setTime(1500)}>Reset</button>
        </div>

    </div>
    )


}

export default Timer;