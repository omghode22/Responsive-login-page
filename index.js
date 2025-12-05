const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener('click', () =>{
    container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener('click', () =>{
    container.classList.remove("sign-up-mode");
});

const password = 
document.getElementById("password"); 
const toggle = 
document.getElementById("togglePassword");

toggle.addEventListener("click", () => {
    const type = password.type === "password" ? "text" : "password";

    password.type = type; 

    toggle.classList.toggle("fa-eye-slash");
});