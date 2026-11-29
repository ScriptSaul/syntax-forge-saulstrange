import { useParams, Link } from 'react-router'
import { useState } from 'react'
import trials from '../data/trials'

function TrialDetail(props) {
    const [isCheckpointVisible, setIsCheckpointVisible] = useState(false)
    const params = useParams()
    const notesStorageKey = `trial-${params.trialId}-notes`
    const [attemptNotes, setAttemptNotes] = useState(() => localStorage.getItem(notesStorageKey) ?? '')
    const matchingTrial = trials.find((trial) => trial.id === Number(params.trialId))
    if (!matchingTrial) {
        return <p>Trial not found.</p>
    } 

    return (
        <main>
            <Link to ="/">Back to Trials</Link>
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
            <label>
                <input
                    type="checkbox"
                    checked={props.completedTrialIds.includes(matchingTrial.id)}
                    onChange={(event) => {
                        props.onTrialCompleteChange(matchingTrial.id, event.target.checked)
                    }}
                />
                {`Mark Trial ${matchingTrial.id} Complete`}
            </label>
            
        </main>
        )
    }


export default TrialDetail  