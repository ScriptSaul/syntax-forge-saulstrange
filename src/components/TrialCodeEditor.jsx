import { useState, useRef } from 'react'


const closingPairs = {
    '(': ')',
    '[': ']',
    '{': '}'
}


export default function TrialCodeEditor(props) {
    const draftStorageKey = `trial-${props.trialId}-draft`
    const [draftCode, setDraftCode] = useState(() => localStorage.getItem(draftStorageKey) ?? '')
    const lastPairEdit = useRef(null)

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

    return <>
     {props.starterCode && (
            <div>
            <button
                type="button" 
                onClick={() => handleDraftChange(props.starterCode)}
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
            <button type="button" onClick={() => props.handleRunCode(draftCode)}>
                Run Code
            </button>
            <section>
                <h3>Console Output</h3>
                <pre>
                    {props.consoleOutput || 'Run your code to see the output here.'}
                </pre>
            </section>
    </>
}