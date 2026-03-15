// Smooth Scrolling for Navigation Links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();

        let target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const userMessages = document.getElementById("user-messages");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    let name = contactForm.querySelector("input[type='text']").value;
    let email = contactForm.querySelector("input[type='email']").value;
    let message = contactForm.querySelector("textarea").value;

    // Validation
    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields!");
        return;
    }

    // Create message box
    let messageDiv = document.createElement("div");

    messageDiv.innerHTML = `
        <div style="background:#f4f6f9; padding:10px; margin:10px; border-radius:10px;">
        <strong>Name:</strong> ${name}<br>
        <strong>Email:</strong> ${email}<br>
        <strong>Message:</strong> ${message}
        </div>
    `;

    userMessages.appendChild(messageDiv);

    alert("Message Sent Successfully!");

    contactForm.reset();

});


// ADMIN LOGIN
const adminForm = document.getElementById("admin-form");
const userResponseSection = document.getElementById("user-responses");

// hide responses initially
userResponseSection.style.display = "none";

adminForm.addEventListener("submit", function(e){

    e.preventDefault();

    let username = adminForm.querySelector("input[type='text']").value;
    let password = adminForm.querySelector("input[type='password']").value;

    // simple login
    if(username === "admin" && password === "1234"){

        alert("Login Successful!");

        userResponseSection.style.display = "block";

    } else {

        alert("Invalid Username or Password");

    }

});