//variables
const form = document.querySelector("#vacation"); 	//refers to the entire vacation form
const incomeEl = document.querySelector("#income"); 	//user entered income value
const fixedEl = document.querySelector("#fixedCosts");	//user entered fixedCosts value
const flexibleEl = document.querySelector("#flexibleCosts");	//user entered flexibleCosts value
const savingsEl = document.querySelector("#savings");	//user entered savings value
const daysEl = document.querySelector("#days");	//user entered days value

const tripPotEl = document.querySelector("#tripPot");	//where the trip pot is displayed
const allowanceEl = document.querySelector("#allowance");	//where the daily allowance is displayed
const resultBox = document.querySelector("#result");	//where results is displayed

//money formatter from lab
const fmtUSD = n => `$${n.toFixed(2)}`; 
const fmtUSDRounded = n => `$${n.toFixed(0)}`; 


form.addEventListener("submit", e => {	
e.preventDefault(); 

//changes the strings to numbers
const income = +incomeEl.value; 
const fixed = +fixedEl.value;
const flexible = +flexibleEl.value;
const savings = +savingsEl.value;
const days = +daysEl.value;

if (isNaN(income) || isNaN(fixed) || isNaN(flexible)|| isNaN(savings) || isNaN(days) || 
	income < 0 || fixed < 0 || flexible < 0 || savings < 0 || days < 0) {
	alert("Please enter valid positive numbers.");
	return; //this if will check if any values are <0 and stops 
}

const savingsAmt = (income*savings)/100;
const tripPot = income - fixed - flexible - savingsAmt;
const allowance = tripPot/days;

allowanceEl.classList.remove("fail", "warn", "pass");

if(allowance <=0) 
{
	allowanceEl.classList.add("badge", "fail");
}
else if(allowance <30)
{
	allowanceEl.classList.add("badge", "warn");
}
else
{
	allowanceEl.classList.add("badge", "pass");
}

//this references the function we wrote earlier
tripPotEl.textContent = fmtUSD(tripPot);	//displays formatted trip pot 
allowanceEl.textContent = fmtUSDRounded(allowance);	//shows the daily allowance as rounded 
resultBox.hidden = false;

console.table({income, fixed, flexible, savings, days, tripPot, allowance });
});
