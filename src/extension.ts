import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('easy-exec.runLineAsCommand', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active editor found.');
            return;
        }

        // 1. Get the text on the current line
        const position = editor.selection.active;
        const lineText = editor.document.lineAt(position.line).text.trim();

        if (!lineText) {
            vscode.window.showWarningMessage('The current line is empty.');
            return;
        }

        // Comments must be ignored
        if (lineText.startsWith('#') || lineText.startsWith('//') || lineText.startsWith("::")) {
            vscode.window.showWarningMessage('Trying to execute a comment?');
            return;
        }

        // 2. Find the active terminal, or create a new one if none exists
        let terminal = vscode.window.activeTerminal;
        if (!terminal) {
            terminal = vscode.window.createTerminal('Line Command Runner');
        }

        // 3. Show the terminal panel to the user
        // Passing `false` means the terminal won't steal focus from the text editor
        terminal.show(false); 

        // 4. Send the text to the terminal and execute it
        // The second parameter is `addNewLine` (defaults to true), which acts like pressing 'Enter'
        terminal.sendText(lineText, true); 
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}