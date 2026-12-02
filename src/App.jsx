import { useState } from 'react'
import { Routes, Route, Link } from 'react-router'
import './App.css'
import TrialCard from './components/TrialCard'
import TrialDetail from './components/TrialDetail'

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
    localStorage.setItem(`trial-${trialId}-complete`, isChecked)
    if (isChecked) {
      setCompletedTrialIds((currentTrialIds) => [...currentTrialIds, trialId])
    } else {
      setCompletedTrialIds((currentTrialIds) =>
        currentTrialIds.filter((id) => id !== trialId)
      )
    }
  }
  console.log('completedTrialIds', completedTrialIds)
  const nextIncompleteTrial = trials.find((trial) => {
    return !completedTrialIds.includes(trial.id)
  })
  console.log('nextIncompleteTrial', nextIncompleteTrial)
  
  return (
    <Routes>
      <Route path="/" element={
      <main>
        <h1>Welcome to the Syntax Forge</h1>
        <p>Completed Trials: {completedTrialIds.length} of {trials.length}</p>
        <progress value={completedTrialIds.length} max={trials.length} aria-label="Trial completion progress."/>
        {nextIncompleteTrial ? (
          <Link to={`/trials/${nextIncompleteTrial.id}`}>
            Continue to {nextIncompleteTrial.trialTitle}
          </Link>
        ) : `All trials completed! You're really Forging ahead!🧠🔨`}

        {trials.map((trial) => (
          <TrialCard
            key={trial.id}
            trialId={trial.id}
            trialTitle={trial.trialTitle}
            challengeText={trial.challengeText}
            expectedOutput={trial.expectedOutput}
            isTrialComplete={completedTrialIds.includes(trial.id)}
            onTrialCompleteChange={(isChecked) => {
              console.log('isChecked', isChecked)
              handleTrialCompleteChange(trial.id, isChecked)
            }}

          />
        ))}
      </main>
      } />
      <Route path="/trials/:trialId" element={
        <TrialDetail
          onTrialCompleteChange={handleTrialCompleteChange}
          completedTrialIds={completedTrialIds}

        />
      } />
    </Routes>
  )
}

export default App
