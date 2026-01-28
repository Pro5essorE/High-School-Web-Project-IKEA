// Tyerone CHen
//6/5/2024
//Form Validation code plus cookies and stuff

//const for everything else
const welcomeText = document.getElementById("welcomeText")

//const vars for forms
const submitBtn = document.getElementById("submitBtn");
const formArea = document.forms["contactForm"];


// form function
function processForm(event) {
    //event.preventDefault(); ////for testing purposes

    var formValid = true; // assume by default form is false as to prevent any bugs lol
    var totalInValidNum = 0; // logic, for every error, it will ++1 to the var, so that if it is over 1, then it is invalid ^_^b

    try {
        // A better way of not counting the btn would be a switch case as the btn isnt always the last item
        for (let i = 0; i < formArea.length; i++) {
            let currElement = formArea[i];
            let elementErrBox = document.getElementById(`${currElement.id}-err`);

            //switch statement :]
            switch (currElement.type)
            {
                case "text":
                    if (currElement.value == "") {
                        totalInValidNum += 1
                        elementErrBox.classList.add("valid-InCorrect");
                        elementErrBox.classList.remove("valid-Correct")
                        elementErrBox.innerHTML = "Please Enter A Valid Input!";
                    }
                    else {
                        elementErrBox.classList.add("valid-Correct")
                        elementErrBox.classList.remove("valid-InCorrect");
                        elementErrBox.innerHTML = "Looks Good!";

                        if (currElement.id === "fNameBox") {
                            applyLocal(currElement.value);
                        }
                    }
                    break;

                case "email":
                    if (currElement.value == "") {
                        totalInValidNum += 1
                        elementErrBox.classList.add("valid-InCorrect");
                        elementErrBox.classList.remove("valid-Correct")
                        elementErrBox.innerHTML = "Please Enter A Valid Input!";
                    }
                    else {
                        elementErrBox.classList.add("valid-Correct")
                        elementErrBox.classList.remove("valid-InCorrect");
                        elementErrBox.innerHTML = "Looks Good!";
                    }
                    break;

                case "number":
                    if (currElement.value == "") {
                        totalInValidNum += 1
                        elementErrBox.classList.add("valid-InCorrect");
                        elementErrBox.classList.remove("valid-Correct")
                        elementErrBox.innerHTML = "Please Enter A Valid Input!";
                    }
                    else {
                        elementErrBox.classList.add("valid-Correct")
                        elementErrBox.classList.remove("valid-InCorrect");
                        elementErrBox.innerHTML = "Looks Good!";
                    }
                    break;

                case "select-one":
                    if (currElement.value == "") {
                        totalInValidNum += 1
                        elementErrBox.classList.add("valid-InCorrect");
                        elementErrBox.classList.remove("valid-Correct")
                        elementErrBox.innerHTML = "Please Select A Valid Input!";
                    }
                    else {
                        elementErrBox.classList.add("valid-Correct")
                        elementErrBox.classList.remove("valid-InCorrect");
                        elementErrBox.innerHTML = "Looks Good!";
                    }
                    break;

                case "checkbox":
                    if (!currElement.checked) {
                        totalInValidNum += 1
                        elementErrBox.classList.add("valid-InCorrect");
                        elementErrBox.classList.remove("valid-Correct")
                        elementErrBox.innerHTML = "Please Mark as Agree!";
                    }
                    else {
                        elementErrBox.classList.add("valid-Correct")
                        elementErrBox.classList.remove("valid-InCorrect");
                        elementErrBox.innerHTML = "Looks Good!";
                    }
                    break;
            }

        }

        if (totalInValidNum > 0) {
            formValid = false;
        }
            else{
                formValid = true;
            }

        if (formValid == false) {
            throw "One or More Elements are NOT VALID";
        }
    }

    catch (err) {
        event.preventDefault();
    }
}


// cookies function
function applyLocal(inputData) {
    localStorage.setItem("userName", inputData);
}


// window onload thing
window.onload = function () {
    let userName = localStorage.getItem("userName");
    if (!userName) {
        welcomeText.innerHTML = "Welcome: Guest";
        console.log("No Username Data Found");
    }
    else {
        welcomeText.innerHTML = `Welcome: ${userName}`;
        console.log(`Username Data : ${userName}`);
    }
}


// onclick crap
if (submitBtn.addEventListener) {
    submitBtn.addEventListener("click", processForm, false);
}
else if (submitBtn.attachEvent) {
    submitBtn.attachEvent("onclick", processForm);
}