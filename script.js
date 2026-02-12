 let s = 0 
function deviner() {
const a = 9
 let proposition=Number( document.getElementById("proposition").value)
    s++
    if (proposition > a ){
        document.getElementById("message").textContent="Le nombre entre est plus grand que le nombre secret 😒"
    }
 else if (proposition < a ){
    document.getElementById("message").textContent="le nombre entre est plus petit que le nombre secret 😒"
}

else  { 
    document.getElementById("message").textcontext="Bravo ❤️😝🎉!! Tu as trouve le nombre secret .🏆 !"
}
document.getElementById("compte").textContent="Tu as essaye :"+s 
console.log("Tu as entré :", proposition, "Type :", typeof proposition);

    }
document.getElementById("deviner").addEventListener("click",deviner)

