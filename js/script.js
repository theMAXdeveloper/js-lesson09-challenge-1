// invite button
const addGuestButton = document.querySelector(".invite");
// label for the invite button
const guestInputLabel = document.querySelector(".add-guest label");
// text input box
const guestInput = document.querySelector(".add-guest input");
// unordered list (not yet visible)
const guestList = document.querySelector(".guest-list");
// span class for number of guests attending
const guestCount = document.querySelector(".attendance");
// alert when guest list is full (not yet visible)
const guestFull = document.querySelector(".alert");
// assign dishes button
const assignButton = document.querySelector(".assign");
// assigned items UL
const assignedItems = document.querySelector(".assigned-items");


addGuestButton.addEventListener("click", function () {
    addToList();
    clearInput();
    updateGuestCount();
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addToList();
        clearInput();
        updateGuestCount();
    };
});

const clearInput = function () {
    guestInput.value = "";
};

const addToList = function () {
    const guest = guestInput.value;
    // console.log(guest);
    if (guest !== "") {
        let listItem = document.createElement("li");
        listItem.innerText = guest;
        guestList.append(listItem);
    };
};

const updateGuestCount = function () {
    const guests = document.querySelectorAll(".guest-list li");
    guestCount.innerText = guests.length;

    if (guests.length === 8) {
        addGuestButton.classList.add("hide");
        guestInput.classList.add("hide");
        guestInputLabel.classList.add("hide");
        guestFull.classList.remove("hide");
    };
};

const assignItems = function () {
    const potLuckItems = ["assorted juices", "coconut water", "water", "assorted fruit", "potato chips", "musubi", "rice", "galbi short ribs", "thai curry", "fried rice", "pad thai", "lau lau"];
    
    const allGuests = document.querySelectorAll(".guest-list li");

    for (let guest of allGuests) {
        let randomPotluckIndex = Math.floor(Math.random() * potLuckItems.length);
        let randomPotluckItem = potLuckItems[randomPotluckIndex];

        let listItem = document.createElement("li");
        listItem.innerText = `${guest.innerText} is bringing ${randomPotluckItem}.`;

        assignedItems.append(listItem);

        potLuckItems.splice(randomPotluckIndex, 1);
    };
};

assignButton.addEventListener("click", function () {
    assignItems();
    assignButton.disabled = true;
});


