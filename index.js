// MAKING CALCULATOR

const display = document.getElementById("display");

// function for displaying and giving input of numbers and doing functions
function appendToDisplay(input){
   display.value += input;
}


// function for clearing my display in order to do mroe calculations!!
function clearDisplay(){
  display.value = "";
}


// function to equality button and i have used try catch block for proper error handling!!!
function calculate(){
   try{
      display.value = eval(display.value);
   }catch(error){
      display.value = "Error";
   }
   
}

