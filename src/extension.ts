import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('easy-exec.runLineAsCommand', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active editor found.');
            return;
        }

        const selections = editor.selections;
        let commands: string[] = [];

        for (const selection of selections) {
            const startLine = selection.start.line;
            const endLine = selection.end.line;

            for (let lineNum = startLine; lineNum <= endLine; lineNum++) {
                const lineText = editor.document.lineAt(lineNum).text.trim();
                if (lineText) {
                    commands.push(lineText);
                }
            }
        }

        // Remove duplicates (important for overlapping selections)
        commands = [...new Set(commands)];

        // Filter out comments and empty lines
        commands = commands.filter(line => {
            const trimmed = line.trim();
            return trimmed &&
                !trimmed.startsWith('#') &&
                !trimmed.startsWith('//') &&
                !trimmed.startsWith('::');
        });

        if (commands.length === 0) {
            vscode.window.showWarningMessage('No executable lines found.');
            return;
        }

        let terminal = vscode.window.activeTerminal;
        if (!terminal) {
            terminal = vscode.window.createTerminal('Line Command Runner');
        }

        terminal.show(false);

        for (const cmd of commands) {
            terminal.sendText(cmd, true);
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}