const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select")
const toCurr = document.querySelector(".to select")



for (let select of dropdowns) {
    for (curCode in countryList) {
        let newoption = document.createElement("option");
        newoption.value = curCode;
        newoption.innerText = curCode;
        if(select.name ==="from" && curCode ==="USD"){
            newoption.selected = "selected";
        }else if(select.name ==="to" && curCode ==="INR"){
            newoption.selected = "selected";
        }
        select.append(newoption)
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target)
    });
}

const updateFlag = (element)=>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;

}


btn.addEventListener("click", (e)=>{
    e.preventDefault();
    start();
})

const start = async ()=>{
    let amount = document.querySelector(".amount input")
    let amtVal = amount.value;
    console.log(amtVal);
    if(amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    }
    let fromVal = fromCurr.value.toLowerCase();
    let toVal = toCurr.value.toLowerCase();
    console.log(fromVal,toVal);
    let Base_URL = `https://latest.currency-api.pages.dev/v1/currencies/${fromVal}.json`
    let response = await fetch(Base_URL);
    let data = await response.json();
    let conAmt = data[fromVal][toVal];
    
    let totalAmt = amtVal*conAmt;
    console.log(totalAmt);
    
    let msg = document.querySelector(".msg");
    msg.innerText = `${amtVal} ${fromCurr.value} = ${totalAmt} ${toCurr.value}`;
    
}

window.onload = start();