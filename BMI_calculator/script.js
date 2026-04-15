const massInput = document.getElementById("mass");
const heightInput = document.getElementById("height");
const submit = document.getElementById("submit");
let bmi = document.getElementById("bmi");

let result;

function bmiCalculator(){
    
    mass = Number(massInput.value);
    height = Number(heightInput.value);

    result = mass / Math.pow(height, 2);
    bmi.textContent = `The BMI is ${result.toFixed(1)}`;
}

submit.addEventListener("click", bmiCalculator);