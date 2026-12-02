import { useParams, Link } from 'react-router'
import { useState } from 'react'
import trials from '../data/trials'

function TrialDetail(props) {
    const [isCheckpointVisible, setIsCheckpointVisible] = useState(false)
    const [isSolutionVisible, setIsSolutionVisible] = useState(false)
    const params = useParams()
    const notesStorageKey = `trial-${params.trialId}-notes`
    const [attemptNotes, setAttemptNotes] = useState(() => localStorage.getItem(notesStorageKey) ?? '')
    // const [isCopied, setIsCopied] = useState(false)
    // const [copyError, setCopyError] = useState('')
    
    const matchingTrial = trials.find((trial) => trial.id === Number(params.trialId))
    const [draftCode, setDraftCode] = useState('')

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
            {matchingTrial.codeStarter && (
                <section>
                    <h2>Starter Code</h2>
                    <pre className='starter-code'><code>{matchingTrial.codeStarter}</code></pre>
                    {/* <button onClick={async () => {
                        setCopyError('')
                        try{
                            await navigator.clipboard.writeText(matchingTrial.codeStarter)
                            setIsCopied(true)
                            setTimeout(() => setIsCopied(false), 2000)
                        } catch (error) {
                            setCopyError("Couldn't copy. Select the starter code and copy with Ctrl+C(Windows), Cmd+C(Mac), or right-click and select Copy.")
                        }
                    }}>
                    {isCopied ? 'Copied!' : 'Copy Code'}
                    </button>
                    {copyError && <p>{copyError}</p>} */}

                </section>
            )}

            <label className="code-editor">
                Your Code:
                <textarea
                    value={draftCode}
                    onChange={(event) => setDraftCode(event.target.value)}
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