let users = JSON.parse(localStorage.getItem("users")) || [];
let foods = JSON.parse(localStorage.getItem("foods")) || [];

/* REGISTER */
function register(){
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;
let role=document.getElementById("role").value;

users.push({name,email,password,role});
localStorage.setItem("users",JSON.stringify(users));

alert("Registered Successfully");
window.location="login.html";
}

/* LOGIN */
function login(){

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let user=users.find(u=>u.email===email && u.password===password);

if(!user){
alert("Invalid Login");
return;
}

localStorage.setItem("currentUser",JSON.stringify(user));

if(user.role==="donor"){
window.location="donor.html";
}else{
window.location="ngo.html";
}
}

/* LOGOUT */
function logout(){
localStorage.removeItem("currentUser");
window.location="login.html";
}

/* GPS LOCATION */
function getLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(function(pos){

let lat=pos.coords.latitude;
let lon=pos.coords.longitude;

document.getElementById("location").value = lat + "," + lon;

});

}else{
alert("GPS not supported");
}
}

/* ADD FOOD */
function addFood(){

let foodName=document.getElementById("foodName").value;
let quantity=document.getElementById("quantity").value;
let location=document.getElementById("location").value;
let expiry=document.getElementById("expiry").value;

let user=JSON.parse(localStorage.getItem("currentUser"));

let food={
foodName,
quantity,
location,
expiry,
status:"Available",
donor:user.email
};

foods.push(food);
localStorage.setItem("foods",JSON.stringify(foods));

alert("Food posted! NGOs notified");

displayFood();
}

/* DISPLAY FOOD */
function displayFood(){

let list=document.getElementById("foodList");
if(!list) return;

let foods=JSON.parse(localStorage.getItem("foods")) || [];
let user=JSON.parse(localStorage.getItem("currentUser"));

list.innerHTML="";

foods.forEach((food,index)=>{

if(user.role==="donor" && food.donor!==user.email) return;

let li=document.createElement("li");

li.innerHTML=`
<b>${food.foodName}</b><br>
Qty: ${food.quantity}<br>
Location: ${food.location}<br>
Expiry: ${food.expiry}<br>
Status: ${food.status}

<iframe
width="100%"
height="200"
style="border:0"
src="https://www.google.com/maps?q=${food.location}&output=embed">
</iframe>
`;

if(user.role==="ngo" && food.status==="Available"){
li.innerHTML+=`<br><button onclick="acceptFood(${index})" class="btn btn-primary mt-2">Accept</button>`;
}

list.appendChild(li);

});

/* Notification */
if(user.role==="ngo" && foods.length>0){
console.log("New food available");
}
}

/* ACCEPT FOOD */
function acceptFood(index){

let foods=JSON.parse(localStorage.getItem("foods")) || [];

foods[index].status="Accepted by NGO";

localStorage.setItem("foods",JSON.stringify(foods));

displayFood();
}

displayFood();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(() => console.log("Service Worker Registered"));
}
let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;

  document.getElementById("installBtn").style.display = "block";
});

document.getElementById("installBtn").addEventListener("click", () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();

    deferredPrompt.userChoice.then(choice => {
      if (choice.outcome === "accepted") {
        console.log("App Installed");
      }
      deferredPrompt = null;
    });
  }
});