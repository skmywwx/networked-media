// Countdown timer
const Hours = document.getElementById('hours'); 
const Minutes = document.getElementById('minutes');
const Seconds = document.getElementById('seconds');

// const targetDate = new Date("December 9 2026 00:00:00").getTime(); 
// AI code tutor on updating new target date
// defining next midnight

// const Test = true; 

function getTarget(){
    // if(Test){
    //     return new Date(Date.now() + 10000); 
    // }

    const next = new Date();
    next.setDate(next.getDate()+1); 
    next.setHours(0,0,0,0);
    return next;  
}

let target = getTarget(); 


function timer(){
    const currentDate = new Date().getTime();
    // const distance = targetDate - currentDate; 
    let distance = target - currentDate; 

    const hours = Math.floor(distance/1000/60/60) % 24; 
    const minutes= Math.floor(distance/1000/60) % 60; 
    const seconds = Math.floor(distance/1000) % 60;
    
    // console.log(hours+":"+minutes+":"+seconds); 
    Hours.innerHTML = hours;
    Minutes.innerHTML = minutes; 
    Seconds.innerHTML = seconds; 

    // Reference: AI code tutor from Claude, Sonnet 5.5
    if(distance < 0 ){
        // Hours.innerHTML = "00"; 
        // Minutes.innerHTML = "00"; 
        // Seconds.innerHTML = "00"; 
        target = getTarget(); 
        distance = target - new Date(); 
    };

}
 

setInterval(timer, 1000); 