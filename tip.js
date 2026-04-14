// Dom
const billAmountInput = document.getElementById("billAmount");
const tipInput = document.getElementById("tipInput");
const increasePeopleBtn = document.getElementById("plus-btn");
const decreasePeopleBtn = document.getElementById("minus-btn");
const calculateButton = document.getElementById("calculate-btn");
const errorMessage = document.getElementById("error");
const totalPerPerson = document.getElementById("perPerson");
const people = document.getElementById("numberOfPeople");

// Function to calculate total per person
const calculateFoodTotal = (billAmount, tipPercent, numPeople) => {
  const tipPercentage = tipPercent / 100;
  const tipAmount = billAmount * tipPercentage;
  const totalBill = billAmount + tipAmount;
  return totalBill / numPeople;
};

document.getElementById("calculate-btn").addEventListener("click", () => {
  const billAmount = Number(billAmountInput.value);
  const tipPercent = Number(tipInput.value);
  const total = calculateFoodTotal(billAmount, tipPercent, count);
  totalPerPerson.innerHTML = "$" + total.toFixed(2);
});

//Increament & decreament of people
let count = 1; // Start at 1 to match the initial display
document.getElementById("plus-btn").addEventListener("click", () => {
  count += 1;
  people.innerHTML = count;
  // Recalculate and update total per person
  const billAmount = Number(billAmountInput.value);
  const tipPercent = Number(tipInput.value);
  const total = calculateFoodTotal(billAmount, tipPercent, count);
  totalPerPerson.innerHTML = "$" + total.toFixed(2);
});

document.getElementById("minus-btn").addEventListener("click", () => {
  if (count > 1) {
    count -= 1;
    people.innerHTML = count;
    // Recalculate and update total per person
    const billAmount = Number(billAmountInput.value);
    const tipPercent = Number(tipInput.value);
    const total = calculateFoodTotal(billAmount, tipPercent, count);
    totalPerPerson.innerHTML = "$" + total.toFixed(2);
  }
});
