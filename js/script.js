// Secondhand: local digital clock and stopwatch driven by one-shot timers.
const result=document.getElementById("result");
let clockTimer=null;let stopwatchTimer=null;let stopwatchStart=0;let stopwatchElapsed=0;
const showClock=()=>{result.innerHTML=new Date().toLocaleTimeString();clockTimer=setTimeout(showClock,1000);};
const startClock=()=>{if(clockTimer===null){showClock();}};
const stopClock=()=>{if(clockTimer!==null){clearTimeout(clockTimer);clockTimer=null;}result.innerHTML="Clock paused.";};
const showStopwatch=()=>{const elapsed=Date.now()-stopwatchStart;stopwatchElapsed=elapsed;const minutes=Math.floor(elapsed/60000);const seconds=Math.floor(elapsed%60000/1000);const tenths=Math.floor(elapsed%1000/100);result.innerHTML=minutes+":"+String(seconds).padStart(2,"0")+"."+tenths;stopwatchTimer=setTimeout(showStopwatch,100);};
const startStopwatch=()=>{if(stopwatchTimer!==null){return;}stopwatchStart=Date.now()-stopwatchElapsed;showStopwatch();};
const pauseStopwatch=()=>{if(stopwatchTimer!==null){clearTimeout(stopwatchTimer);stopwatchTimer=null;}result.innerHTML="Paused · "+Math.floor(stopwatchElapsed/1000)+" seconds";};
const resetStopwatch=()=>{if(stopwatchTimer!==null){clearTimeout(stopwatchTimer);stopwatchTimer=null;}stopwatchElapsed=0;result.innerHTML="00:00.0";};
document.getElementById("controls").innerHTML='<button onclick="startClock()">Start clock</button><button onclick="stopClock()">Pause clock</button><button onclick="startStopwatch()">Start stopwatch</button><button onclick="pauseStopwatch()">Pause stopwatch</button><button onclick="resetStopwatch()">Reset</button>';