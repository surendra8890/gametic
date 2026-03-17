let surendraa=document.querySelectorAll(".surendra");
let surendra23=document.querySelector(".surendra2");
let surendra3=document.querySelector(".messagecontainer");
let surendra4=document.querySelector("#newgame");
let surendra5=document.querySelector("#surendra7");
let turno=true;
const winpossibility=[[0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]];
surendraa.forEach((surendra)=>{
surendra.addEventListener("click",()=>{
console.log("box was clicked");
if(turno){
	surendra.innerText="O";
	turno=false;
  }
  else{
	surendra.innerText="X";
	turno=true;
  }
  surendra.disabled=true;
   checkwinner();
});
});
const surendra9=()=>{
  for(let box of surendraa){
    box.disabled=true;
  }

};

const message=(winner)=>{
surendra5.innerText=`🎉🎉🎉Congratulation you are Win 🎉🎉🎉${winner}`;
  surendra3.classList.remove("hide");
 
  surendra9();
};
const checkwinner=()=>{
  for( let surendramawliya of winpossibility){
  //  console.log(surendramawliya);
   let var1=surendraa[surendramawliya[0]].innerText;
   let var2=surendraa[surendramawliya[1]].innerText;
   let var3=surendraa[surendramawliya[2]].innerText;
   if(var1 !=""&&var2 !=""&&var3 !=""){
   if(var1===var2&&var2===var3){
    console.log("you are winner");
    message(var1);
     }
   }
    // console.log(
    //   surendraa[surendramawliya[0]].innerText,
    //   surendraa[surendramawliya[1]].innerText,
    //   surendraa[surendramawliya[2]].innerText
    // );
  }
}; 
// const surendra9=()=>{
//   for(let box of surendraa){
//     box.disabled=true;
//   }

// };

const enableboxes=()=>{
  for(let box of surendraa){
    box.disabled=false;
    box.innerText="";
  }

};
const resetgame=()=>{
  turno=true;
  enableboxes();
  surendra3.classList.add("hide");
  
};
surendra23.addEventListener("click",resetgame);


surendra4.addEventListener("click",resetgame);

