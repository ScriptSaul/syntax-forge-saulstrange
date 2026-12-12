import { useParams, Link } from 'react-router'
import { useState } from 'react'
import trials from '../data/trials'
import TrialCodeEditor from './TrialCodeEditor'

function TrialDetail(props) {

    const params = useParams()
    const notesStorageKey = `trial-${params.trialId}-notes`
    const matchingTrial = trials.find((trial) => trial.id === Number(params.trialId))

    const [isSolutionVisible, setIsSolutionVisible] = useState(false)
    const [revealHintCount, setRevealHintCount] = useState(0)
    const [attemptNotes, setAttemptNotes] = useState(() => localStorage.getItem(notesStorageKey) ?? '')
    const [consoleOutput, setConsoleOutput] = useState('')


    function handleRunCode(draftCode) {
        const worker = new Worker(new URL('./codeRunner.worker.js', import.meta.url))
        const timeoutId = setTimeout(() => {
            worker.terminate()
            setConsoleOutput('Code execution timed out after 5 seconds. Check for infinite loops or long-running code.')
        }, 5000) // 5 seconds timeout
        worker.addEventListener('message', (event) => {
            clearTimeout(timeoutId)
            setConsoleOutput(event.data)
        })
        worker.postMessage({ codeToRun: draftCode })
    }

    if (!matchingTrial) {
        return <p>Trial not found.</p>
    }

    const isTrialComplete = props.completedTrialIds.includes(matchingTrial.id)

    return (
        <main>
            <Link to="/">Back to Trials</Link>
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

            <TrialCodeEditor
                trialId={matchingTrial.id}
                starterCode={matchingTrial.starterCode}
                consoleOutput={consoleOutput}
                handleRunCode={handleRunCode}
            />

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

