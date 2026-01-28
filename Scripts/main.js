// Tyerone Chen
// 6/5/2024

//const for everything else
const welcomeText = document.getElementById("welcomeText")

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