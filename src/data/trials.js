
let trials = [{
  id: 1,

  trialTitle: "Trial I: Forge Inventory",

  challengeText: "Given ['iron', 'coal', 'iron', 'wood'], use filter() to keep only the 'iron' items.",

  expectedOutput: "['iron', 'iron']",
  
  checkpointText: "After you save the result of .filter() into a variable, put console.log() on the very next line and pass it that variable. You should see ['iron', 'iron'] in the console.",

  codeStarter: `const items = ['iron', 'coal', 'iron', 'wood']`,

  solutionCode: `const ironItems = items.filter(item => item === 'iron')`
  

}, {
  id: 2,

  trialTitle: "Trial II: Upgrade the Gear",

  challengeText: "Given [10, 20, 30], use map() to add 5 to each gear level.",

  expectedOutput: "[15, 25, 35]",

  checkpointText: "Right after you save the result of .map() in a variable, use console.log() to print that variable. You should see [15, 25, 35] in the console.",

  codeStarter: `const gearLevels = [10, 20, 30]`,

  solutionCode: `const upgradedGear = gearLevels.map(level => level + 5)`

}, {
  id: 3,

  trialTitle: "Trial III: Heal Gerald",

  challengeText: "Start with Gerald's health at 50 using useState. Display his HP and give the Heal button functionality that increases it by 10, using the previous state.",

  expectedOutput: "Gerald's HP starts at 50, click Heal, and it changes to 60, and so on.",

  checkpointText: "Inside the click handler, put a console.log() on the line immediately before the state setter. Log the current HP. The first click should log 50, and the second click should log 60. Check the console to verify the output.",

  codeStarter: `
  import { useState } from 'react'
  function HealGerald() {
    return (
      <button>Heal</button>
    )
  }
  `,
  solutionCode: `
  import { useState } from 'react'
  function HealGerald() {
    const [health, setHealth] = useState(50)
    return (
      <div>
        <p>Gerald's HP: {health}</p>
        <button onClick={() => setHealth(prevHealth => prevHealth + 10)}>Heal</button>
      </div>
    )
  }
  `
}
]

export default trials