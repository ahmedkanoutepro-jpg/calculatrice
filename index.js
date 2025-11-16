const dislplay = document.getElementById("display");

function appendToDisplay(input){
dislplay.value += input;
}
function clearDisplay (){
dislplay.value = "";
}
function calculate(){
    try {
        dislplay.value = eval (dislplay.value);
    }
 catch (error)
 {
display.value = "Error";
 }
}