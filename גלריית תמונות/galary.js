const arr=["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg"];
let name=document.getElementById("name")
let enter=document.getElementById("enter")
let btn=document.getElementById("btn") 
let i=0

let flag=true

document.getElementById("img").style.background=`url(${arr[5]})`

function addName(){
 if(flag){ 
       document.getElementById("h1").innerHTML+=name.value

       flag=false
      
    }
}
document.getElementById("enter").addEventListener("click",addName)
 
function img1(){
    if(i!=arr.length-1)
    i++
   if(card1===card2){}

 document.getElementById("h3").innerHTML=   `תמונה מספר  ${i+1}`;
 

}
     document.getElementById("right").addEventListener("click",img1)

function img2(){
    if(i!=0)    
    i--
 document.getElementById("img").style.background=`url(${arr[i]})`
 document.getElementById("h3").innerHTML=   `תמונה מספר  ${i+1}`;

}

     document.getElementById("left").addEventListener("click",img2)


