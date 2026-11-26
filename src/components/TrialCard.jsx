import { useState } from 'react'

function TrialCard(props) {
    const notesStorageKey = `trial-${props.trialId}-notes`
    const completionStorageKey = `trial-${props.trialId}-complete`

    const [isCheckpointVisible, setIsCheckpointVisible] = useState(false)

    const [attemptNotes, setAttemptNotes] = useState(() => localStorage.getItem(notesStorageKey) ?? '')



    return (
      <section>
        <h2>{props.trialTitle}</h2>
        <p>{props.challengeText}</p>
        <p>Expected output: {props.expectedOutput}</p>
        <button onClick={() => setIsCheckpointVisible(!isCheckpointVisible)}>
          {!isCheckpointVisible ? 'Show Checkpoint' : 'Hide Checkpoint'}
        </button>
        {isCheckpointVisible && (
          <p>{props.checkpointText}</p>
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
            }
            } 
            
            placeholder="Add notes"
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={props.isTrialComplete}
            onChange={(event) => {
              localStorage.setItem(completionStorageKey, event.target.checked)
              props.onTrialCompleteChange(event.target.checked)
            }}
          />
          {`Mark Trial ${props.trialId} Complete`}
        </label>
      </section>
    )

}

export default TrialCard


      