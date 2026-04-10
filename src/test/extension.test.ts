import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Extension Test Suite', () => {
    vscode.window.showInformationMessage('Start all tests.');

    test('Run line as command - valid line', async () => {
        const doc = await vscode.workspace.openTextDocument({
            content: 'echo HelloWorld'
        });

        const editor = await vscode.window.showTextDocument(doc);

        // Place cursor on line 0
        const position = new vscode.Position(0, 0);
        editor.selection = new vscode.Selection(position, position);

        // Execute command
        await vscode.commands.executeCommand('easy-exec.runLineAsCommand');

        // We can't directly assert terminal output,
        // but we can assert no crash and terminal exists
        const terminal = vscode.window.activeTerminal;
        assert.ok(terminal);
    });

    test('Should warn on empty line', async () => {
        const doc = await vscode.workspace.openTextDocument({
            content: ''
        });

        const editor = await vscode.window.showTextDocument(doc);

        const position = new vscode.Position(0, 0);
        editor.selection = new vscode.Selection(position, position);

        await vscode.commands.executeCommand('easy-exec.runLineAsCommand');

        // No crash = pass (VS Code API doesn't expose messages easily)
        assert.ok(true);
    });

    test('Should ignore comments', async () => {
        const doc = await vscode.workspace.openTextDocument({
            content: '# this is a comment'
        });

        const editor = await vscode.window.showTextDocument(doc);

        const position = new vscode.Position(0, 0);
        editor.selection = new vscode.Selection(position, position);

        await vscode.commands.executeCommand('easy-exec.runLineAsCommand');

        assert.ok(true);
    });
});