
const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");



 
buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const value = button.textContent;

        // CLEAR
        if (value === "C") {
            display.value = "";
        }

        // EQUAL
        else if (value === "=") {
            try {
                display.value = eval(display.value);
            } catch (error) {
                display.value = "Error";
            }
            
        }
        else if(value === "⌫"){
            display.value = display.value.slice(0,-1) 
        }

        // OPERATORS CHECK (prevent double operators)
        else if (
            value === "+" ||
            value === "-" ||
            value === "*" ||
            value === "/"
        ) {

            const lastChar = display.value.slice(-1); 

            if (
                lastChar === "+" ||
                lastChar === "-" ||
                lastChar === "*" ||
                lastChar === "/"
            ) {
                return; 
            }

            display.value += value;
        }

      
        else {
            display.value = display.value + value;
        }

    });

});

