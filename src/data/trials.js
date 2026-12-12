
const trials = [
  {
    id: 1,
    trialTitle: "Trial I: Forge Inventory",
    challengeText: "Given ['iron', 'coal', 'iron', 'wood'], create a new array containing only the 'iron' items.",
    expectedOutput: "['iron', 'iron']",
    hints: [
      'Hint 1: Which array method keeps only the items that match a condition?',
      'Hint 2: Use filter() on the array and save it to a new variable. Filter checks one item at a time and keeps it when your callback returns true.'
    ],
    starterCode: `const items = ['iron', 'coal', 'iron', 'wood']`,
    solutionCode: `const result = items.filter(item => item === 'iron')
console.log(result)`
  },

  {
    id: 2,
    trialTitle: "Trial II: Upgrade the Gear",
    challengeText: "Given [10, 20, 30], use map() to add 5 to each gear level.",
    expectedOutput: "[15, 25, 35]",
    hints: [
      'Hint 1: Which array method allows you to transform each item in an array?',
      'Hint 2: Use map() to create a new array with the transformed items.'
    ],
    starterCode: `const gearLevels = [10, 20, 30]`,
    solutionCode: `const upgradedGear = gearLevels.map(level => level + 5)
  console.log(upgradedGear)`
  },

  {
    id: 3,
    trialTitle: "Trial III: Heal Gerald",
    challengeText: "Start with Gerald's health at 50 using useState. Display his HP and give the Heal button functionality that increases it by 10, using the previous state.",
    expectedOutput: "Gerald's HP starts at 50, click Heal, and it changes to 60, and so on.",
    hints: [
      'Hint 1: How do you initialize a state variable with a default value in React?',
      'Hint 2: Use the useState hook to manage Gerald\'s health and update it when the Heal button is clicked.'
    ],
    starterCode: `import { useState } from 'react'

function HealGerald() {
  return (
    <div>
      <button>Heal</button>
    </div>
  )
}`,
    solutionCode: `import { useState } from 'react'

function HealGerald() {
  const [health, setHealth] = useState(50)
    
  return (
    <div>
      <p>Gerald's HP: {health}</p>
      <button onClick={() => setHealth(prevHealth => prevHealth + 10)}>Heal</button>
    </div>
  )
}`
  }
]

export default trials