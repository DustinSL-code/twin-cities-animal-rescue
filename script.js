/*JavaScript for contact.html form*/

const interestData = [
    { 
        type: "volunteer",
        description:
        "Volunteers help with animal care, event support, and community outreach."
    },
    {
        type: "foster",
        description:
        "Foster homes provide temporary care for animals until they are ready for adoption."
    },
    {
        type: "adoption",
        description:
        "Learn about available pets and our adoption process."
    }
];

/*===*/

const interestSelect = document.getElementById("interest");
const interestInfo = document.getElementById("interestInfo");
const form = document.getElementById("form");

/*===*/

function displayInterestInfo() {

    const selection = interestSelect.value;

    const match = interestData.find(item => item.type === selection);

    interestInfo.textContent = match ? match.description : "";
}

/*===*/

interestSelect.addEventListener("change", function() {

    displayInterestInfo();

    saveInterest();
});

loadInterest();

/*localStorage for form data*/

function saveInterest() {
    
    localStorage.setItem("interestType", interestSelect.value);
}

/*===*/

function loadInterest() {

    const saved = localStorage.getItem("interestType");

    if (saved) {

        interestSelect.value = saved;

        displayInterestInfo();
    }
}

/*Form Validation*/

form.addEventListener("submit", function(event) {

    let valid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

/*Name Validation*/

if (name.length < 2) {

    document.getElementById("nameError").textContent = "Enter your First and Last name.";

    valid = false;
}

/*Email Validation*/

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)) {

    document.getElementById("emailError").textContent = "Enter your email address.";

    valid = false;
}

/*Message Validation*/

if (message.length < 10) {

    document.getElementById("messageError").textContent = "Message must be at least 10 characters.";

    valid = false;
}

/*Invalid Form Submission*/

if (!valid) {

    event.preventDefault();
}
}); 

