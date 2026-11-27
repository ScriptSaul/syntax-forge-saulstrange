import { useParams } from 'react-router'
import { useState } from 'react'
import trials from '../data/trials'

function TrialDetail() {
    const [isCheckpointVisible, setIsCheckpointVisible] = useState(false)
    const params = useParams()
    const notesStorageKey = `trial-${params.trialId}-notes`
    const [attemptNotes, setAttemptNotes] = useState(() => localStorage.getItem(notesStorageKey) ?? '')
    console.log('Attempt notes', attemptNotes)
    const matchingTrial = trials.find((trial) => trial.id === Number(params.trialId))
    console.log('Matching trial',matchingTrial)
    if (!matchingTrial) {
        return <p>Trial not found.</p>
    } 

    return (
        <main>
            <h1>{matchingTrial.trialTitle}</h1>
            <p>{matchingTrial.challengeText}</p>
            <p>Expected output: {matchingTrial.expectedOutput}</p>
            <button onClick={() => setIsCheckpointVisible(!isCheckpointVisible)}>
                {!isCheckpointVisible ? 'Show Checkpoint' : 'Hide Checkpoint'}
            </button>
            {isCheckpointVisible && (
                <p>Checkpoint: {matchingTrial.checkpointText}</p>
            )}
            
            <label>
                Attempt Notes:
                <textarea
                    id={notesStorageKey}
                    value={attemptNotes}
                    onChange={(event) => {
                        setAttemptNotes(event.target.value)
                        localStorage.setItem(notesStorageKey, event.target.value)
                        console.log('localStorage', localStorage.getItem(notesStorageKey))
                    }}
                    placeholder="Add notes"
                />
            </label>
        </main>
        )
    }


export default TrialDetail  