var pet_info = {
  name: "Larry",
  weight: 35,
  happiness: 7
};

// Connect the button and output paragraph from index.html.
const devButton = document.querySelector("#dev-message");
const output = document.querySelector("#data-output");

if (!devButton || !output) {
  console.error(
    "Could not find the Show Dev Message button or output paragraph."
  );
} else {
  devButton.addEventListener("click", showDevMessage);
}

// Load the message from data.json when the button is clicked.
async function showDevMessage() {
  output.textContent = "Loading...";

  try {
    const response = await fetch("./data.json");

    // fetch does not throw automatically for HTTP errors such as 404.
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();
    output.textContent = data.message;
  } catch (error) {
    console.error("Could not load data.json:", error);
    output.textContent = "Sorry, the data could not be loaded.";
  }
}

// Set up the pet buttons after the page is ready.
$(function () {
  checkAndUpdatePetInfoInHtml("Larry is ready to start!");

  $(".treat-button").on("click", clickedTreatButton);
  $(".play-button").on("click", clickedPlayButton);
  $(".exercise-button").on("click", clickedExerciseButton);
  $(".rest-button").on("click", clickedRestButton);

  $(".tip-button").on("click", function () {
    $(".care-tips").slideToggle(300);
  });
});

function clickedTreatButton() {
  pet_info.happiness += 2;
  pet_info.weight += 1;
  checkAndUpdatePetInfoInHtml("Larry is happier after the treat!");
}

function clickedPlayButton() {
  pet_info.happiness += 2;
  pet_info.weight -= 1;
  checkAndUpdatePetInfoInHtml("So much fun! Larry wants to play again.");
}

function clickedExerciseButton() {
  pet_info.happiness -= 2;
  pet_info.weight -= 1;
  checkAndUpdatePetInfoInHtml("Larry feels stronger after exercise!");
}

function clickedRestButton() {
  pet_info.happiness += 1;
  checkAndUpdatePetInfoInHtml("Larry feels happier after resting!");
}

function checkAndUpdatePetInfoInHtml(message) {
  pet_info.weight = Math.max(0, pet_info.weight);
  pet_info.happiness = Math.max(0, Math.min(10, pet_info.happiness));

  updatePetInfoInHtml();
  showPetMessage(message);
}

function updatePetInfoInHtml() {
  $(".name").text(pet_info.name);
  $(".weight").text(pet_info.weight);
  $(".happiness").text(pet_info.happiness);

  const happinessPercent = pet_info.happiness * 10;
  $(".meter-fill").css("width", happinessPercent + "%");

  $(".pet-image").attr(
    "alt",
    `${pet_info.name} has ${pet_info.happiness} happiness out of 10`
  );
}

function showPetMessage(message) {
  $(".pet-message").text(message);
  $(".pet-image").fadeTo(150, 0.45).fadeTo(300, 1);
}

// DevTools examples. The error line is commented out so it won't
// create a red Console error every time the page loads.
console.table(pet_info);
console.log("Example info message");
console.warn("Example warning message");
// console.error("Example error message");