
let trials = [{
  id: 1,
  trialTitle: "Trial I: Forge Inventory",
  challengeText: "Given ['iron', 'coal', 'iron', 'wood'], use filter() to keep only the 'iron' items.",
  expectedOutput: "['iron', 'iron']",
  checkpointText: "After you save the result of .filter() into a variable, put console.log() on the very next line and pass it that variable. You should see ['iron', 'iron'] in the console."
}, {
  id: 2,
  trialTitle: "Trial II: Upgrade the Gear",
  challengeText: "Given [10, 20, 30], use map() to add 5 to each gear level.",
  expectedOutput: "[15, 25, 35]",
  checkpointText: "Right after you save the result of .map() in a variable, use console.log() to print that variable. You should see [15, 25, 35] in the console."
}, {
  id: 3,
  trialTitle: "Trial III: Heal Gerald",
  challengeText: "Start with Gerald's health at 50 using useState. Display his HP and add a Heal button that increases it by 10, using the previous state.",
  expectedOutput: "Gerald's HP starts at 50 and increases by 10 each time the Heal button is clicked.",
  checkpointText: "Inside the click handler, put a console.log() on the line immediately before the state setter. Log the current HP. The first click should log 50, and the second click should log 60. Check the console to verify the output."
}
]

export default trials