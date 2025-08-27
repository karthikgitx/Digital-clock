function updateclock(){

    const now= new Date();
    const hours=now.getHours().toString().padEnd(2,0);
    const minutes=now.getMinutes().toString().padEnd(2,0);
    const seconds=now.getSeconds().toString().padEnd(2,0);
    const timestart= `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").textContent=timestart;

}
updateclock();
setInterval(updateclock,1000);
