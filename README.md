# Easy Exec

Easily execute commands from a text file.

## Features

If you store some frequently used commands in a text file, this extension provides an easy way to execute them. Simply place the cursor in the line whose text content is the command you want to execute and press `Ctrl + Shift + R` (or `Cmd + Shift + R` in Mac) to execute it.

## Phase 1: Setting Up Your Environment
Before you start coding, you need to prepare your machine.

1.  **Install Node.js:** Download and install the LTS version from [nodejs.org](https://nodejs.org/).
2.  **Install Yeoman and VS Code Generator:** Open your terminal (or Command Prompt) and run:
    ```bash
    npm install -g yo generator-code
    ```
    This tool scaffolds the boilerplate code for you.

## Phase 2: Generating the Extension Scaffold
1.  Open your terminal.
2.  Run the following command:
    ```bash
    yo code
    ```
3.  Follow the prompts:
    * **What type of extension?** New Extension (TypeScript)
    * **What's the name?** easy-exec
    * **What's the identifier?** easy-exec
    * **Description?** Execute selected lines as terminal commands.
    * **Initialize a git repository?** Yes/No
    * **Bundle with webpack?** No
    * **Package manager?** npm

4.  Open the folder in VS Code:
    ```bash
    cd easy-exec
    code .
    ```

## Phase 3: Code Walkthrough

1.  **Command Registration:**
    `vscode.commands.registerCommand('easy-exec.runLineAsCommand', ...)`
    This registers the function to the command palette. You define the command ID here.

2.  **Accessing the Editor:**
    `const editor = vscode.window.activeTextEditor;`
    Ensures that there is an open file to read from.

3.  **Handling Selections:**
    The code iterates through `editor.selections` to support multi-cursor/multi-selection, then loops through the lines within those selections.

4.  **Cleaning the Input:**
    * `.trim()` removes unnecessary whitespace.
    * The `filter` block specifically ignores lines starting with `#`, `//`, or `::` so that your notes aren't accidentally executed.

5.  **Terminal Integration:**
    * `vscode.window.activeTerminal` checks if you already have a terminal open.
    * If not, `vscode.window.createTerminal` spawns a new one.
    * `terminal.sendText(cmd, true)` executes the command in the shell.

6. **Keybindings:**
    * Set the key bindings in `package.json`.

## Phase 4: Running and Testing
1.  Press `F5` in VS Code. This opens a new "Extension Development Host" window.
2.  Open any file in that new window.
3.  Type some commands (e.g., `echo Hello`, `ls`).
4.  Highlight the lines.
5.  Open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`) and type "Easy Exec: Run Selected Lines".

## Phase 5: Packaging
To share your extension:
1.  Install `vsce` (VS Code Extension Manager): `npm install -g vsce`
2.  Run `vsce package` in your terminal to create a `.vsix` file.

## Release Notes

### 0.0.1

- Initial release of Easy Exec

### 0.0.2

- Does not execute on comments (gives a warning instead).
- Added tests.
- Setup CI.

### 0.0.3

- Multiple line execution supports.
- Will now ignore blank lines and comments.
