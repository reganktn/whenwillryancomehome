import { app } from "./firebase-config.js";

import {
getFirestore,
doc,
onSnapshot,
updateDoc,
increment
}
from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const db = getFirestore(app);

const statsRef = doc(db,"stats","ryan");

const LAST_HOME_DATE = "2026-06-01";

const awayDaysEl = document.getElementById("awayDays");
const homeDaysEl = document.getElementById("homeDays");
const stayDaysEl = document.getElementById("stayDays");
const statusText = document.getElementById("statusText");

function updateClock(){

document.getElementById("clock")
.textContent =
new Date().toLocaleString();

}

setInterval(updateClock,1000);
updateClock();

function updateAwayDays(){

const startDate =
new Date(LAST_HOME_DATE);

const today =
new Date();

const diff =
Math.floor(
(today-startDate)/
(1000*60*60*24)
);

awayDaysEl.textContent = diff;

if(diff > 365){
statusText.textContent =
"MYTHICAL CREATURE";
}
else if(diff > 100){
statusText.textContent =
"LOST IN THE VOID";
}
else if(diff > 30){
statusText.textContent =
"WHERE IS HE?";
}
else{
statusText.textContent =
"RECENTLY SPOTTED";
}

}

updateAwayDays();

setInterval(
updateAwayDays,
60000
);

onSnapshot(
statsRef,
(snapshot)=>{

if(!snapshot.exists())
return;

const data =
snapshot.data();

homeDaysEl.textContent =
data.homeDays ?? 0;

stayDaysEl.textContent =
data.stayDays ?? 0;

}
);

document
.getElementById("homeUp")
.addEventListener(
"click",
()=>{
updateDoc(
statsRef,
{
homeDays:
increment(1)
}
);
}
);

document
.getElementById("homeDown")
.addEventListener(
"click",
()=>{
updateDoc(
statsRef,
{
homeDays:
increment(-1)
}
);
}
);

document
.getElementById("stayUp")
.addEventListener(
"click",
()=>{
updateDoc(
statsRef,
{
stayDays:
increment(1)
}
);
}
);

document
.getElementById("stayDown")
.addEventListener(
"click",
()=>{
updateDoc(
statsRef,
{
stayDays:
increment(-1)
}
);
}
);