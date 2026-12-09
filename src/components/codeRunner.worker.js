self.addEventListener('message', (event) => {
    const codetoRun = event.data.codetoRun
    console.log('Worker received code to run:', codetoRun)
    const logLines = []
    const practiceConsole = {
        log: (...args) => {
            const formattedArgs = args.map(arg => {
                if(Array.isArray(arg)) {
                    return JSON.stringify(arg)
                }
                return String(arg)
            })
            self.console.log(...formattedArgs) // Log to the worker's console for debugging
            logLines.push(formattedArgs.join(' '))
        }
    }
    try {
        new Function('console', `'use strict';\n${codetoRun}`)(practiceConsole) // Use the Function constructor to create a new function with the provided code
    } catch (error) {
        console.log('Caught an error while executing the code:', error)
        logLines.push(`Error: ${error.message}`)
    }
    console.log('Worker sending: ', logLines.join('\n'))
    self.postMessage(logLines.join('\n')) // Send the console output back to the main thread
    self.close() // Terminate the worker after processing the message
})