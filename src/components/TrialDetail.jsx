import { useParams, Link } from 'react-router'
import { useState } from 'react'
import trials from '../data/trials'

function TrialDetail(props) {
    const [isCheckpointVisible, setIsCheckpointVisible] = useState(false)
    const [isSolutionVisible, setIsSolutionVisible] = useState(false)
    const [revealHintCount, setRevealHintCount] = useState(0)
    const params = useParams()
    const notesStorageKey = `trial-${params.trialId}-notes`
    const draftStorageKey = `trial-${params.trialId}-draft`
    const [attemptNotes, setAttemptNotes] = useState(() => localStorage.getItem(notesStorageKey) ?? '')
    const [draftCode, setDraftCode] = useState(() => localStorage.getItem(draftStorageKey) ?? '')
    // const [isCopied, setIsCopied] = useState(false)
    // const [copyError, setCopyError] = useState('')
    
    const matchingTrial = trials.find((trial) => trial.id === Number(params.trialId))


    function handleDraftChange(newCode) {
        setDraftCode(newCode)
        localStorage.setItem(draftStorageKey, newCode)
    }

    if (!matchingTrial) {
        return <p>Trial not found.</p>
    } 

    const isTrialComplete = props.completedTrialIds.includes(matchingTrial.id)

    return (
        <main>
            <Link to ="/">Back to Trials</Link>
            <h1>{matchingTrial.trialTitle}</h1>
            <p>Status: {isTrialComplete ? 'Complete' : 'Incomplete'}</p>
            <p>{matchingTrial.challengeText}</p>
            <p>Expected output: {matchingTrial.expectedOutput}</p>
                <section>
                    <h2>Gerald's Guidance</h2>
                    {matchingTrial.hints.slice(0, revealHintCount).map((hint, index) => (
                        <p key={index}>{hint}</p>
                    ))}
                    {revealHintCount < matchingTrial.hints.length && (
                        <button onClick={() => setRevealHintCount(revealHintCount + 1)}>
                            Reveal Next Hint
                        </button>
                    )}

                </section>
            {matchingTrial.starterCode && (
                <button
                    type="button" 
                    onClick={() => handleDraftChange(matchingTrial.starterCode)}
                    disabled={draftCode.length > 0}
                    >
                        Load Starter Code
            </button>)}
            <label className="code-editor">
                Your Code:
                <textarea
                    value={draftCode}
                    onChange={(event) => handleDraftChange(event.target.value)}
                    placeholder="Write your code here"
                />
            </label>
            
            <button onClick={() => setIsCheckpointVisible(!isCheckpointVisible)}>
                {!isCheckpointVisible ? 'Show Checkpoint' : 'Hide Checkpoint'}
            </button>

            {isCheckpointVisible && (
                <p>Checkpoint: {matchingTrial.checkpointText}</p>
            )}

            {matchingTrial.solutionCode && (
            <section>
                <button onClick={() => setIsSolutionVisible(!isSolutionVisible)}>
                    {!isSolutionVisible ? 'Show Solution' : 'Hide Solution'}
                </button>
                {isSolutionVisible && (
                    <pre className='solution-code'><code>{matchingTrial.solutionCode}</code></pre>
                )}
            </section>
            )}
            
            <label>
                Attempt Notes:
                <textarea
                    id={notesStorageKey}
                    value={attemptNotes}
                    onChange={(event) => {
                        setAttemptNotes(event.target.value)
                        localStorage.setItem(notesStorageKey, event.target.value)
                    }}
                    placeholder="Add notes"
                />
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={isTrialComplete}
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

