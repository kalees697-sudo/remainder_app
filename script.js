let reminders=[];

if(Notification.permission!="granted"){
Notification.requestPermission();
}

function login(){

let user=
document.getElementById(
"username"
).value;

let pass=
document.getElementById(
"password"
).value;

if(
user==="admin"
&&
pass==="1234"
){

document.getElementById(
"loginPage"
).classList.add("hidden");

document.getElementById(
"appPage"
).classList.remove("hidden");

}
else{
alert(
"Use admin / 1234"
);
}

}

function logout(){
location.reload();
}

function addReminder(){

let txt=
document.getElementById(
"reminderText"
).value;

let time=
document.getElementById(
"reminderTime"
).value;

if(!txt||!time){
alert("Fill all fields");
return;
}

let reminder={
id:Date.now(),
text:txt,
time:time,
done:false
};

reminders.push(reminder);

showReminders();

document.getElementById(
"reminderText"
).value="";
}

function showReminders(){

let list=
document.getElementById("list");

list.innerHTML="";

reminders.forEach(r=>{

list.innerHTML+=`
<div class="reminder-box">

<div>
<b>${r.text}</b>
<div class="small">
${r.time}
</div>
</div>

<button
class="deleteBtn"
onclick="removeReminder(${r.id})">
Delete
</button>

</div>
`;

});

}

function removeReminder(id){

reminders=
reminders.filter(
r=>r.id!==id
);

showReminders();
}

setInterval(()=>{

let now=
new Date();

reminders.forEach(r=>{

let t=
new Date(r.time);

if(
now>=t &&
!r.done
){

new Notification(
"Reminder",
{
body:r.text
});

alert(
"Reminder: "+r.text
);

r.done=true;
}

})

},1000);