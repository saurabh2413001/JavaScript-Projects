const clock = document.getElementById("clock");
const date = document.getElementById("date");

const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

const buttons = document.querySelectorAll(".tab-btn");
const tabs = document.querySelectorAll(".tab");

function updateClock() {

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

    date.innerHTML = now.toDateString();

    document.getElementById("india").innerHTML =
    now.toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata"});

    document.getElementById("uk").innerHTML =
    now.toLocaleTimeString("en-GB",{timeZone:"Europe/London"});

    document.getElementById("usa").innerHTML =
    now.toLocaleTimeString("en-US",{timeZone:"America/New_York"});

    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours();

    secondHand.style.transform =
    `translateX(-50%) rotate(${sec*6}deg)`;

    minuteHand.style.transform =
    `translateX(-50%) rotate(${min*6}deg)`;

    hourHand.style.transform =
    `translateX(-50%) rotate(${hr*30 + min*0.5}deg)`;
}

setInterval(updateClock,1000);
updateClock();

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("light");
});

/* STOPWATCH */

let stopwatch;
let seconds = 0;

function startStopwatch(){

    clearInterval(stopwatch);

    stopwatch=setInterval(()=>{

        seconds++;

        let hrs=Math.floor(seconds/3600);
        let mins=Math.floor((seconds%3600)/60);
        let secs=seconds%60;

        document.getElementById("display").innerHTML =
        `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;

    },1000);
}

function stopStopwatch(){
    clearInterval(stopwatch);
}

function resetStopwatch(){

    clearInterval(stopwatch);

    seconds=0;

    document.getElementById("display").innerHTML =
    "00:00:00";
}

/* COUNTDOWN */

let countdown;

function startCountdown(){

    clearInterval(countdown);

    let time =
    parseInt(document.getElementById("minutes").value) * 60;

    countdown = setInterval(()=>{

        let mins = Math.floor(time/60);
        let secs = time%60;

        document.getElementById("timerDisplay").innerHTML =
        `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;

        if(time<=0){
            clearInterval(countdown);
            alert("Time's Up!");
        }

        time--;

    },1000);
}

buttons.forEach((button)=>{

    button.addEventListener("click",()=>{

        tabs.forEach((tab)=>{
            tab.classList.remove("active");
        });

        document
            .getElementById(button.dataset.tab)
            .classList.add("active");
    });

});