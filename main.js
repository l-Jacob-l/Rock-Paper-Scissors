//This program is the classical Rock, Paper, Scissors game
//The user can play many times against the computer
//The number of wins, ties, and losses will be recorded

//Declare the global variables
var p1Choice = 1;
var wins = 0;
var ties = 0;
var losses = 0;

//the user's choice defaults to Rock when the program runs
showElement("p1RockImage");
hideElement("p1PaperImage");
hideElement("p1ScissorsImage");

// Hides images to start
hideElement("compRockImage");
hideElement("compPaperImage");
hideElement("compScissorsImage");

// The user chooses their option and the correct image appears
// Rock = 1    Paper = 2    Scissors = 3
onEvent("guess_dropdown", "change", function( ) {
  hideElement("compRockImage");
  hideElement("compPaperImage");
  hideElement("compScissorsImage");
  hideElement("trophy_img");
  hideElement("frowny_img");
  hideElement("tie_img");

  if (getText("guess_dropdown") == "Rock") {
    p1Choice = 1; //rock
    showElement("p1RockImage");
    hideElement("p1PaperImage");
    hideElement("p1ScissorsImage");
  } else if (getText("guess_dropdown") == "Paper") {
    p1Choice = 2; //paper
    hideElement("p1RockImage");
    showElement("p1PaperImage");
    hideElement("p1ScissorsImage");
  } else if (getText("guess_dropdown") == "Scissors") {
    p1Choice = 3; //scissors
    hideElement("p1RockImage");
    hideElement("p1PaperImage");
    showElement("p1ScissorsImage");
  }
});

// Determines computers's choice, then determines the winner
onEvent("play_btn", "click", function( ) {
  var compChoice;
  compChoice = randomNumber(1,3);

  if (compChoice == 1) {
    showElement("compRockImage");
    hideElement("compPaperImage");
    hideElement("compScissorsImage");
  } else if (compChoice == 2) {
    hideElement("compRockImage");
    showElement("compPaperImage");
    hideElement("compScissorsImage");
  } else if (compChoice == 3) {
    hideElement("compRockImage");
    hideElement("compPaperImage");
    showElement("compScissorsImage");
  }

  if (p1Choice == compChoice) {
    showElement("tie_img");
    hideElement("trophy_img");
    hideElement("frowny_img");
    ties = ties + 1;
  } else if (p1Choice == 1) {
    if (compChoice == 3) {
      hideElement("tie_img");
      showElement("trophy_img");
      hideElement("frowny_img");
      wins = wins + 1;
    } else {
      hideElement("tie_img");
      showElement("frowny_img");
      hideElement("trophy_img");
      losses = losses + 1;
    }
  } else if (p1Choice == 2) {
    if (compChoice == 1) {
      hideElement("tie_img");
      showElement("trophy_img");
      hideElement("frowny_img");
      wins = wins + 1;
    } else {
      hideElement("tie_img");
      showElement("frowny_img");
      hideElement("trophy_img");
      losses = losses + 1;
    }
  } else if (p1Choice == 3) {
    if (compChoice == 2) {
      hideElement("tie_img");
      showElement("trophy_img");
      hideElement("frowny_img");
      wins = wins + 1;
    } else {
      hideElement("tie_img");
      showElement("frowny_img");
      hideElement("trophy_img");
      losses = losses + 1;
    }
  }

  // Updates the number of wins, ties, and losses
  setNumber("winsNumber", wins);
  setNumber("tiesNumber", ties);
  setNumber("lossesNumber", losses);
});
