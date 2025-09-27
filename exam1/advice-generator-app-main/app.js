// https://api.adviceslip.com/advice

const adviceIdEl = document.getElementById("advice-id");
const adviceTextEl = document.getElementById("advice-text");
const diceBtn = document.getElementById("dice-btn")

async function getAdvice() {
    console.log("vefxvi")
    try{
        const res = await fetch("https://api.adviceslip.com/advice", {cache: "no-cache"})
        const data = await res.json();
        const { id, advice} = data.slip;
        console.log()
        adviceIdEl.innerHTML = id;
        adviceTextEl.innerHTML = `"${advice}"`;
    } catch (err) {
        adviceTextEl.innerHTML = "Failed to fetch advice.";
        console.error(err);
    }
}
diceBtn.addEventListener("click", getAdvice);
getAdvice();
















