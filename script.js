const roles=[
"Software Development Enthusiast",
"AI & LLM Security Enthusiast",
"Data Analytics Enthusiast"
];

let i=0,j=0,del=false;

function type(){
let current=roles[i];
if(!del){
document.getElementById("typing").textContent=current.substring(0,j++);
if(j>current.length){del=true;setTimeout(type,1000);return;}
}else{
document.getElementById("typing").textContent=current.substring(0,j--);
if(j<0){del=false;i=(i+1)%roles.length;}
}
setTimeout(type,100);
}
type();
