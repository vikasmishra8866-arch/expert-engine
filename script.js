const box = document.querySelector(".box")

const registerBtn = document.querySelector(".registerBtn")
const loginBtn = document.querySelector(".loginBtn")

registerBtn.addEventListener("click",()=>{

box.classList.add("active")

})

loginBtn.addEventListener("click",()=>{

box.classList.remove("active")

})

function register(){

alert("Register karne ke liye WhatsApp par contact kare")

}

function login(){

let user = document.getElementById("loginUser").value
let pass = document.getElementById("loginPass").value

if(user === "vikas9696" && pass === "Vikas@8400"){

sessionStorage.setItem("login","true")

window.location.href = "dashboard.html"

}else{

alert("Invalid Login")

}

}

function startCracking() {
    let name = document.getElementById('targetName').value.trim();
    let output = document.getElementById('crackOutput');
    
    if(name.length < 4) { alert("Kam se kam 4 letters chahiye!"); return; }

    let prefix = name.substring(0, 4);
    output.innerHTML = "<b>[STATUS]</b> Initializing dictionary attack logic...<br>";

    // Phase 1: Small Letters (vina1234)
    setTimeout(() => {
        let small = prefix.toLowerCase();
        output.innerHTML += `<br><span style="color:#22d3ee">>>> Starting Phase 1: Small Letters [${small}####]</span><br>`;
        runAttack(small, output, () => {

            // Phase 2: Capital Letters (VINA1234)
            let capital = prefix.toUpperCase();
            output.innerHTML += `<br><span style="color:#22d3ee">>>> Starting Phase 2: Capital Letters [${capital}####]</span><br>`;
            runAttack(capital, output, null);

        });
    }, 800);
}

function runAttack(pref, element, callback) {

    let count = 0;

    let loop = setInterval(() => {

        let rand = Math.floor(1000 + Math.random() * 9000);

        element.innerHTML += `[TRYING]: ${pref}${rand} ... <span style="color:#ef4444">FAILED</span><br>`;

        element.scrollTop = element.scrollHeight;

        count++;

        if(count >= 5) {

            clearInterval(loop);

            if(callback) callback();

            else element.innerHTML += `<br><b style="color:#fbbf24">[FINISH] Simulation Complete. No match found.</b><br>`;

        }

    }, 600);

}