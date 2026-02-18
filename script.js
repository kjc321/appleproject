let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".questionTwo");
let h1 = 
document.querySelector("h1");
let iphoneImg = document.querySelector(".iphone-img")
let button = document.querySelector("button");
button.onclick = function(){
    console.log("button check");
 
   
   let answer1 = input1.value;
console.log(answer1);
let answer2 = input2.value;
console.log(answer2);
 
  
  if (answer1 === "purple" && answer2 === "android" ){
  h1.innerHTML="Iphone 16 is the phone for you!";
  iphoneImg.src = "Iphone16.png";
}  else if (answer1 === "pink" && answer2 === "iphone"){
  h1.innerHTML="Iphone 15 ProMax is the phone you were destined to have!";
  iphoneImg.src = "Iphone15.jpg";
} else if (answer1 === "purple" && answer2 === "iphone"){
  h1.innerHTML="Iphone 12 is the best choice for you!";
  iphoneImg.src = "iphone126.jpg";
} else if (answer1 === "pink" && answer2 === "android"){
  h1.innerHTML="Iphone 14 Pro is the best performing phone for you!";
  iphoneImg.src = "iphone142.jpg";
}
};