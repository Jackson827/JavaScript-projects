const countLabelEl = document.getElementById("countLabel");
const decreaseEl = document.getElementById("decreaseBtn");
const increaseEl = document.getElementById("increaseBtn");
const resetEl = document.getElementById("resetBtn");
let result = 0;

const updateLabel = () => {
    countLabelEl.innerText = result;
}

function increase(){
  result ++;
  updateLabel();
}
function reset(){
  result = 0;
  updateLabel();
}
function decrease(){
  result --;
  updateLabel();
}

decreaseEl.addEventListener("click", decrease);
resetEl.addEventListener("click", reset);
increaseEl.addEventListener("click", increase);