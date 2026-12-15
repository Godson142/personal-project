/*let count = 0
count += 1
console.log(count)
console.log(count > 0)
console.log(count < 0)
console.log(count === 0)
count -= 2
console.log(count)
console.log(count < 0)


console.log("Grade Calculator")

let firstScore, secondScore, thirdScore, average;
firstScore = Number(prompt("Enter first score"));
secondScore = Number(prompt("Enter second score"));
thirdScore =  Number(prompt("Enter third score"));
average = (firstScore  + secondScore + thirdScore) / 3;
alert("Your Score: " + average)

if (average >= 85){
    alert("Grade A")
} else if (average  >= 70){
    alert("Grade B")
} else if (average >= 60){
    alert("Grade C")
} else if (average >= 50){
    alert("Grade D")
} else {
    alert("Grade E")
}
*/


let count = 0  //let counting start at 

const display = document.getElementById("counter")

function updateDisplay(){
    display.textContent = count

    if (count > 0){
        display.style.color = "green"
    } else if (count < 0) {
        display.style.color = "red" 
    } else {
        display.style.color = "white"
    }
}

const increaseBtn = document.getElementById("increaseBtn")
increaseBtn.addEventListener("click", function(){
    count += 1
    updateDisplay()
})

const decreaseBtn = document.getElementById("decreaseBtn")
decreaseBtn.addEventListener("click", function(){
    count -= 1
    updateDisplay()
})


const resetBtn = document.getElementById("resetBtn")
resetBtn.addEventListener("click", function(){
    count = 0
    updateDisplay()
})