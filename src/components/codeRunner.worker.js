self.addEventListener('message', (event) => {
    const codeToRun = event.data.codeToRun

    const logLines = []

    // Create a custom console object to capture log output
    const practiceConsole = {
        log: (...args) => {
            const formattedArgs = args.map(arg => {
                if (Array.isArray(arg)) {
                    return JSON.stringify(arg)
                }
                return String(arg)
            })
            logLines.push(formattedArgs.join(' '))
        }
    }

    // Execute the code in a separate context with a custom console object
    try {
        new Function('console', `'use strict';\n${codeToRun}`)(practiceConsole) // Use the Function constructor to create a new function with the provided code
    } catch (error) {
        logLines.push(`Error: ${error.message}`)
    }
    
    self.postMessage(logLines.join('\n')) // Send the console output back to the main thread
    self.close() // Terminate the worker after processing the message
})