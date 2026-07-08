// this is property method
// bad side => we cannot use same elment on the same event more then twice cz it will overwrite the first one 

let fourBtn = document.querySelector('.fourBtn')

fourBtn .onclick = ()=>{
    console.log("i pressed this button");
}



let trBtn = document.querySelector('.trBtn')

trBtn .onclick = ()=>{
    console.log("i pressed the 3rd button once");
}

trBtn .ondblclick = ()=>{
    console.log("i pressed the 3rd button twice");
}



//listener method
//this does not overwrite the first one
//we can use the same element on the same event multiple times

fourBtn.addEventListener('click',()=>{

    console.log("yea 1")
})
fourBtn.addEventListener('click',()=>{

    console.log("yea 2")
})



let fiveBtn=document.querySelector('.fiveBtn')

let show = function(){
    console.log("heelo")
}


fiveBtn.addEventListener('click', show);

// fiveBtn.removeEventListener('click', show);//it will remove the event
