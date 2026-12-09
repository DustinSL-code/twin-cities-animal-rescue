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

/*===*/

