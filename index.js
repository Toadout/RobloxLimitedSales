const userLimited = document.getElementById("userInp");
const refreshBtn = document.getElementById("refreshBtn");
const stopBtn = document.getElementById("stopBtn");
const noPurchases = document.getElementById("noPurchases");
const itemNameTxt = document.getElementById("itemInfo1");
const itemIdTxt = document.getElementById("itemInfo2");
const itemOldRapTxt = document.getElementById("itemInfo3");
const itemNewRapTxt = document.getElementById("itemInfo4");
const itemSaleCounterTxt = document.getElementById("itemInfo5");
const oldRapDecider = document.getElementById("oldRapDecider");
const limitedTit = document.getElementById("limitedTit");
const waitingMessagesTxt = document.getElementById("waitingMessages");
const patience = [
    "Patience is a virtue", // 1
    "Rome wasn't bought in a day", // 2
    "These noobs won't buy limiteds", // 3
    "Are you reading this?", // 4
    "William Chen is a bum", // 5
    "Time is money, money is limiteds, which make limiteds = time?", // 6
    "Why wait for others to buy limiteds when you can buy them?", // 7
    "Just wait for it to load lil bum", // 8
    "Knowing yourself is the beginning of all wisdom", // 9
    "Think before you act and you shall not fear what limiteds you purchase", // 10
    "Educating the mind without educating yourself on limiteds is no education at all", // 11
    "Aristotle didn't buy no roblox limiteds, what a noob", // 12
    "It's never too late to be the person you want to be, e.g rich limited pro", // 13
    "A silly man wishes for more time, a wise man wishes for more limiteds", // 14
    "Time if finite, limiteds are forever", // 15
    "Get your mums credit card and buy some limiteds!" // 16
]
let refreshAmt = 0;
let lastItemId = null;
let stopValue = false;
let randomNum = 1;

function capitalizeFirstLetter(s1){
    return `${s1.charAt(0).toUpperCase()}${s1.slice(1)}`;
}

refreshBtn.onclick = async function getLimited() {
    const proxy = "https://corsproxy.io/?url=";
    const target = "https://api.rolimons.com/market/v1/saleactivity";
    stopValue = false;
    refreshBtn.style.display = "none";
    stopBtn.style.display = "inline-block";

    async function refresh() {
        if(stopValue === false){
            try{
                const data = await fetch(proxy + encodeURIComponent(target + `?t=${Date.now()}`)); // item info

                if(!data.ok){
                    throw new Error(`Data: ${data.status}`);
                }

                const readableData = await data.json(); // just turns data into json to make it readable / usable
                console.log(readableData);
                readableData.activities[0][1];
                const itemId = readableData.activities[0][1]; // get item id
                const oldRap = readableData.activities[0][2];
                const newRap = readableData.activities[0][3];
                const saleNum = readableData.activities[0][4];
                if(itemId !== lastItemId){
                    lastItemId = itemId;
                    console.log(itemId);
                    const target2 = `https://thumbnails.roblox.com/v1/assets?assetIds=${itemId}&size=110x110&format=WebP` // basically just using ts for the img cuz its inside the api idk dont ask me ok
                    console.log(target2);
                    const data2 = await fetch(proxy + encodeURIComponent(target2));
                    if(!data2.ok){
                        throw new Error(`Data: ${data2.status}`)
                    }
                    const readableData2 = await data2.json();

                    console.log(`Readable Data:`, readableData2);
                    const imageLink = readableData2.data[0].imageUrl;
                    console.log("test");
                    console.log(imageLink);

                    document.getElementById("limitedImg").src = imageLink;
                    refreshAmt = 0;
                    itemIdTxt.textContent = `Item Id: ${itemId}`;
                    itemOldRapTxt.textContent = `Old Rap: ${oldRap}`
                    itemNewRapTxt.textContent = `New Rap: ${newRap}`
                    itemSaleCounterTxt.textContent = `Sale Counter: ${saleNum}`
                    noPurchases.textContent = `Found item!`;
                    noPurchases.style.color = `rgb(125, 255, 125)`;
                    waitingMessagesTxt.textContent = ""
                    if(Number(oldRap)>Number(newRap)){
                        limitedTit.style.color = `red`;
                        oldRapDecider.textContent = "old rap > new rap = item rap go down :(";
                        oldRapDecider.style.color = `red`;
                    }
                    else if(Number(newRap)>=Number(oldRap)){
                        limitedTit.style.color = `lime`;
                        oldRapDecider.textContent = "old rap < new rap = item rap go up :)";
                        oldRapDecider.style.color = `lime`;
                    }
                    }
                    
                else{
                    refreshAmt += 1;
                    console.log(`No purchases yet attempt ${refreshAmt}, waiting...`);
                    noPurchases.textContent = `No purchases yet attempt ${refreshAmt}, waiting...`;
                    noPurchases.style.color = `rgb(255, 125, 125)`;
                    if(refreshAmt%4==0 || refreshAmt==1){
                        randomNum = Math.floor(Math.random() * 15) + 1;
                        waitingMessagesTxt.textContent = patience[randomNum];
                    }
                }
            
            }
            catch(err){
                console.log(err.message);
            }
        }
        delayId = setTimeout(refresh,2500);
    }
    refresh()
}

stopBtn.onclick = function(){
    stopValue = true;
    refreshAmt = 0;
    clearTimeout(delayId);
    noPurchases.textContent = ""
    stopBtn.style.display = "none";
    refreshBtn.style.display = "";
    waitingMessagesTxt.textContent = ""
}