const display = document.getElementById("display");
let timer = null;
let starttime = 0;
let elapsedtime = 0;
let isRunning=false;

function start(){
    if(!isRunning){
        const time = Date.now();
    starttime= time - elapsedtime;
    isRunning = true;
    timer = setInterval(update, 10);
    }
    
}
function stop(){
    if(isRunning){
        isRunning= false;
        clearInterval(timer);
        timer = null;
    }
}
function reset(){
    clearInterval(timer);
    elapsedtime = 0;
    starttime=0; 
    isRunning= false;
    display.textContent= "00:00:00:00"
}
function update(){
    elapsedtime = Date.now() - starttime;
    let hours = Math.floor(elapsedtime/(1000*60*60));
    let minutes = Math.floor(elapsedtime/(1000*60)%60);
    let seconds = Math.floor(elapsedtime/(1000)%60);
    let miliseconds = Math.floor((elapsedtime%1000)/10);

    hours= String(hours).padStart(2, '0');
    minutes= String(minutes).padStart(2, '0');
    seconds= String(seconds).padStart(2, '0');
    miliseconds= String(miliseconds).padStart(2, '0');

    const time = `${hours}:${minutes}:${seconds}:${miliseconds}`;

    display.textContent = time;

}