export function gameLogic(Value) {
    console.log(Value)
    let playerChoice = ""
    let robotChoice = ""

    let playerChoiceIndex = NaN

    const robotChoiceIndex = Math.floor(Math.random() * choices.length);
    robotChoice = choices[robotChoiceIndex]["type"]

    for (let i = 0; i < choices.length; i++) {
        if (choices[i]["type"] == Value) {
            playerChoiceIndex = i
            playerChoice = choices[i]["type"]
        }
    }

    console.log(playerChoice, robotChoice, playerChoiceIndex, robotChoiceIndex)

    let feedbackVar = ""
    if (playerChoice && robotChoice) {
        if (playerChoiceIndex !== undefined && playerChoiceIndex !== null &&
        robotChoiceIndex !== undefined && robotChoiceIndex !== null &&
        !isNaN(playerChoiceIndex) && !isNaN(robotChoiceIndex))
        {
            if (playerChoice == robotChoice) {
                feedbackVar = "It is a draw you both chose " + playerChoice
                draws += 1
                console.log(feedbackVar)
            } else if (choices[playerChoiceIndex]["lose"] == choices[robotChoiceIndex]["win"]) {
                feedbackVar = "You won! " + "your choice were: " + playerChoice + ". The robots choice was: " + robotChoice
                wins += 1
                console.log(feedbackVar)
            } else if (choices[playerChoiceIndex]["win"] == choices[robotChoiceIndex]["lose"]) {
                feedbackVar = "You lost! " + "your choice were: " + playerChoice + ". The robots choice was: " + robotChoice
                losses += 1
                console.log(feedbackVar)
            } else {
                console.log("Something went wrong and idk what")
            }

            if (feedbackVar) {
                resultText.textContent = feedbackVar
            }
            
            games += 1

            scoreText.textContent = "Games: " + games + " | Wins: " + wins + " | Losses: " + losses + " | Draws: " + draws
        } else {
            console.warn("playerChoiceIndex or/and robotChoiceIndex is NaN or null");
        }
    } else {
        console.warn("playerChoice or/and robotChoice is NaN or null or an empty string");
    }

}