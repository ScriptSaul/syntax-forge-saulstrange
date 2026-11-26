import { useState } from 'react'
import './App.css'
import TrialCard from './components/TrialCard'

import trials from './data/trials'

console.log(trials)

function App() {
const [completedTrialIds, setCompletedTrialIds] = useState(() => {
    const completedTrials = trials.filter((trial) =>
        localStorage.getItem(`trial-${trial.id}-complete`) === 'true'
    )

    return completedTrials.map((trial) => trial.id)
})

  const handleTrialCompleteChange = (trialId, isChecked) => {
    if (isChecked) {
      setCompletedTrialIds((currentTrialIds) => [...currentTrialIds, trialId])
    } else {
      setCompletedTrialIds((currentTrialIds) =>
        currentTrialIds.filter((id) => id !== trialId)
      )
    }
  }
  console.log('completedTrialIds', completedTrialIds)
  return (
    <main>
      <h1>Welcome to the Syntax Forge</h1>
      <p>Completed Trials: {completedTrialIds.length} of {trials.length}</p>
      {trials.map((trial) => (
        <TrialCard
          key={trial.id}
          trialId={trial.id}
          trialTitle={trial.trialTitle}
          challengeText={trial.challengeText}
          expectedOutput={trial.expectedOutput}
          checkpointText={trial.checkpointText}
          isTrialComplete={completedTrialIds.includes(trial.id)}
          onTrialCompleteChange={(isChecked) => {
            console.log('isChecked', isChecked)
            handleTrialCompleteChange(trial.id, isChecked)
          }}

        />
      ))}
    </main>
  )
}

export default App
