document.addEventListener("DOMContentLoaded", function(){

  // Operator Modal Logic
  const buttons = document.querySelectorAll(".operator-card");
  const modal = document.getElementById("result-modal");
  const modalText = document.getElementById("modal-text");
  const closeModal = document.getElementById("close-modal");

  buttons.forEach(button => {
    button.addEventListener("click", function () {
      const operator = this.querySelector(".symbol").innerText;

      let num1 = prompt("Enter first number:");
      let num2 = prompt("Enter second number:");

      if(!num1 || !num2){
        modalText.innerText="Please enter valid numbers.";
        modal.style.display="block";
        return;
      }

      num1=Number(num1); num2=Number(num2);
      if(isNaN(num1)||isNaN(num2)){
        modalText.innerText="Invalid input. Enter numbers only.";
        modal.style.display="block";
        return;
      }

      let result;
      switch(operator){
        case "+": result=num1+num2; break;
        case "−": result=num1-num2; break;
        case "×": result=num1*num2; break;
        case "÷": 
          if(num2===0){ modalText.innerText="Division by zero is not allowed."; modal.style.display="block"; return; }
          result=num1/num2; break;
        case "%":
          if(num1<num2){ modalText.innerText="First number should be larger for remainder."; modal.style.display="block"; return; }
          if(num2===0){ modalText.innerText="Division by zero is not allowed."; modal.style.display="block"; return; }
          result=num1%num2; break;
        default: modalText.innerText="Unknown operator"; modal.style.display="block"; return;
      }

      modalText.innerText=`${num1} ${operator} ${num2} = ${result}`;
      modal.style.display="block";
    });
  });

  closeModal.addEventListener("click", ()=> modal.style.display="none");
  window.addEventListener("click", e => { if(e.target===modal) modal.style.display="none"; });

  // Multiplication Table Generator
  // Multiplication Table Generator
const generateBtn = document.getElementById("generateTable");
const resetBtn = document.getElementById("resetTable");
const tableOutput = document.getElementById("tableOutput");

generateBtn.addEventListener("click", ()=>{
  const number = Number(document.getElementById("tableNumber").value);
  tableOutput.innerHTML=""; // Clear previous table

  if(!number || number<1){
    alert("Enter a valid number!");
    return;
  }

  for(let i=1;i<=10;i++){
    const line = document.createElement("div");
    line.className="card";
    line.innerText=`${number} × ${i} = ${number*i}`;
    tableOutput.appendChild(line);
  }
});

resetBtn.addEventListener("click", ()=>{
  document.getElementById("tableNumber").value="";
  tableOutput.innerHTML="";
});
});