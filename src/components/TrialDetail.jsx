import { useParams, Link } from 'react-router'
import { useState, useRef } from 'react'
import trials from '../data/trials'


const closingPairs = {
    '(': ')',
    '[': ']',
    '{': '}'
}

function TrialDetail(props) {

    const [isSolutionVisible, setIsSolutionVisible] = useState(false)
    const [revealHintCount, setRevealHintCount] = useState(0)
    const params = useParams()
    const notesStorageKey = `trial-${params.trialId}-notes`
    const draftStorageKey = `trial-${params.trialId}-draft`
    const [attemptNotes, setAttemptNotes] = useState(() => localStorage.getItem(notesStorageKey) ?? '')
    const [draftCode, setDraftCode] = useState(() => localStorage.getItem(draftStorageKey) ?? '')
    const [consoleOutput, setConsoleOutput] = useState('')
    const lastPairEdit = useRef(null)
    
    const matchingTrial = trials.find((trial) => trial.id === Number(params.trialId))

    function saveDraft(newCode) {
        setDraftCode(newCode)
        localStorage.setItem(draftStorageKey, newCode)
    }

    function handleDraftChange(newCode) {
        lastPairEdit.current = null
        saveDraft(newCode)
    }

    function handleEditorKeyDown(event) {
        const textArea = event.currentTarget
        const isUndoShortcut =
            event.ctrlKey && !event.shiftKey && event.key.toLowerCase() === 'z'

        if (isUndoShortcut) {
            const previousEdit = lastPairEdit.current
            if (!previousEdit) return

            event.preventDefault()

            saveDraft(previousEdit.draftCode)
            lastPairEdit.current = null

            requestAnimationFrame(() => {
                textArea.setSelectionRange(previousEdit.start, previousEdit.end)
            })

            return
        }
        const cursorPosition = textArea.selectionStart
        const hasSelection = textArea.selectionStart !== textArea.selectionEnd
        
        if (Object.values(closingPairs).includes(event.key) &&
            !hasSelection &&
            draftCode[cursorPosition] === event.key
        ) {
            event.preventDefault()
            const nextPosition = cursorPosition + 1
            textArea.setSelectionRange(nextPosition, nextPosition)
            return
        }

        const closingPair = closingPairs[event.key]
        if (!closingPair) return

        event.preventDefault()

        const start = textArea.selectionStart
        const end = textArea.selectionEnd
        const textBefore = draftCode.slice(0, start)
        const selectedText = draftCode.slice(start, end)
        const textAfter = draftCode.slice(end)
        const nextDraft = `${textBefore}${event.key}${selectedText}${closingPair}${textAfter}`

        lastPairEdit.current = { draftCode, start, end }

        saveDraft(nextDraft)

        requestAnimationFrame(() => {
            textArea.setSelectionRange(start + 1, end + 1)
        })
    }

    function handleRunCode() {
        const worker = new Worker(new URL('./codeRunner.worker.js', import.meta.url))
        const timeoutId = setTimeout(() => {
            worker.terminate()
            setConsoleOutput('Code execution timed out after 5 seconds. Check for infinite loops or long-running code.')
        }, 5000) // 5 seconds timeout
        worker.addEventListener('message', (event) => {
            clearTimeout(timeoutId)
            console.log('Worker replied:', event.data)
            setConsoleOutput(event.data)
        })
        console.log('Sending code to worker:', draftCode)
        worker.postMessage({ codetoRun: draftCode })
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
            <div>
            <button
                type="button" 
                onClick={() => handleDraftChange(matchingTrial.starterCode)}
                disabled={draftCode.length > 0}
                >
                    Load Starter Code
            </button>
            <p>(clear existing code to load starter code)</p>
            </div>)}
            <label className="code-editor">
                Your Code:
                <textarea
                    value={draftCode}
                    onChange={(event) => handleDraftChange(event.target.value)}
                    onKeyDown={handleEditorKeyDown}
                    placeholder="Write your code here"
                />
            </label>
            <button type="button" onClick={() => handleDraftChange('')}
                    disabled={draftCode.length === 0}
                >
                Clear Editor
            </button>
            <button type="button" onClick={handleRunCode}>
                Run Code
            </button>
            <section>
                <h3>Console Output</h3>
                <pre>
                    {consoleOutput || 'Run your code to see the output here.'}
                </pre>
            </section>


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

