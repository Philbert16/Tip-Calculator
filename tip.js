// Dom
const foodTotalAmountInput = document.getElementById('foodTotalAmount')
const tipInput = document.getElementById('tipInput')
const increasePeopleBtn = document.getElementById('plus-btn')
const decreasePeopleBtn = document.getElementById('minus-btn')
const calculateButton = document.getElementById('calculate-btn')
const errorMessage = document.getElementById('error')
const totalPerPerson = document.getElementById('perPerson')
const people = document.getElementById('numberOfPeople')

//Calculate the total bill per person
const calculateBill = () => {
    //Get the food amount from user input & convert it to a number(.value)

    //Get the tip from user & convert it into a %
    const tipPercentage = (tipInput.value / 100)
    

    //Get the total tip amount

    //Calculate the total(tip amount + total bill)
}