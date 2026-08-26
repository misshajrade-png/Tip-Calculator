const bill = document.getElementById("bill");
const tip = document.getElementById("tip");
const calculate = document.getElementById("btn");
const total = document.getElementById("total");

function calculateTotal() {
  const billValue = parseFloat(bill.value);
  const tipValue = parseFloat(tip.value) ;

  
  const totalValue = billValue + (billValue * (tipValue / 100));

 
  total.innerText = totalValue.toFixed(2);
}

calculate.addEventListener("click", calculateTotal);
