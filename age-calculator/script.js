const birthdayEl = document.getElementById("birthday");
const btnEl = document.getElementById("btn");
const resultEl = document.getElementById("result");

function getAge(){
    const currentDate = new Date();
    const birthdayDate = new Date(birthdayEl.value);
    let age = currentDate.getFullYear() - birthdayDate.getFullYear();
    const month = currentDate.getMonth() - birthdayDate.getMonth();

    if(month < 0 || (month === 0 && month < birthdayDate.getDate())){
        age--;
    }
    
    return age;
}

function calculateAge(){
    const birthdayValue = birthdayEl.value;
    if(birthdayValue === ""){
        alert("Please enter your birthday");
    }
    else{
        const age = getAge(birthdayValue);
        resultEl.innerText = `You are ${age} ${age > 1 ? "years" : "year"} old `;
    }
}

btnEl.addEventListener("click", calculateAge);