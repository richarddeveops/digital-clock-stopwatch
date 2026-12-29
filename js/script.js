// Secondhand: local digital clock and stopwatch driven by one-shot timers.
const result=document.getElementById("result");
let clockTimer=null;let stopwatchTimer=null;let stopwatchStart=0;let stopwatchElapsed=0;
// showClock: handles one focused part of the application.
const showClock=()=>{result.innerHTML=new Date().toLocaleTimeString();clockTimer=setTimeout(showClock,1000);};
// startClock: handles one focused part of the application.
const startClock=()=>{if(clockTimer===null){showClock();}};
// stopClock: handles one focused part of the application.
const stopClock=()=>{if(clockTimer!==null){clearTimeout(clockTimer);clockTimer=null;}result.innerHTML="Clock paused.";};
// showStopwatch: handles one focused part of the application.
const showStopwatch=()=>{const elapsed=Date.now()-stopwatchStart;stopwatchElapsed=elapsed;const minutes=Math.floor(elapsed/60000);const seconds=Math.floor(elapsed%60000/1000);const tenths=Math.floor(elapsed%1000/100);result.innerHTML=minutes+":"+String(seconds).padStart(2,"0")+"."+tenths;stopwatchTimer=setTimeout(showStopwatch,100);};
// startStopwatch: handles one focused part of the application.
const startStopwatch=()=>{if(stopwatchTimer!==null){return;}stopwatchStart=Date.now()-stopwatchElapsed;showStopwatch();};
// pauseStopwatch: handles one focused part of the application.
const pauseStopwatch=()=>{if(stopwatchTimer!==null){clearTimeout(stopwatchTimer);stopwatchTimer=null;}result.innerHTML="Paused · "+Math.floor(stopwatchElapsed/1000)+" seconds";};
// resetStopwatch: handles one focused part of the application.
const resetStopwatch=()=>{if(stopwatchTimer!==null){clearTimeout(stopwatchTimer);stopwatchTimer=null;}stopwatchElapsed=0;result.innerHTML="00:00.0";};
document.getElementById("controls").innerHTML='<button onclick="startClock()">Start clock</button><button onclick="stopClock()">Pause clock</button><button onclick="startStopwatch()">Start stopwatch</button><button onclick="pauseStopwatch()">Pause stopwatch</button><button onclick="resetStopwatch()">Reset</button>';