import * as vscode from 'vscode';
import { tailwindToBootstrap } from './mappings';

let decorationType: vscode.TextEditorDecorationType;

export function activate(context: vscode.ExtensionContext) {
  console.log('Tailwind to Bootstrap Highlighter is now active');

  // Create decoration type with underline
  decorationType = vscode.window.createTextEditorDecorationType({
    textDecoration: 'underline wavy #3b82f6',
    borderWidth: '0 0 2px 0',
    borderStyle: 'none none dotted none',
    borderColor: '#3b82f6',
  });

  // Update decorations on editor change
  let activeEditor = vscode.window.activeTextEditor;
  if (activeEditor) {
    updateDecorations(activeEditor);
  }

  vscode.window.onDidChangeActiveTextEditor(editor => {
    activeEditor = editor;
    if (editor) {
      updateDecorations(editor);
    }
  }, null, context.subscriptions);

  vscode.workspace.onDidChangeTextDocument(event => {
    if (activeEditor && event.document === activeEditor.document) {
      updateDecorations(activeEditor);
    }
  }, null, context.subscriptions);
}

function updateDecorations(editor: vscode.TextEditor) {
  const text = editor.document.getText();
  const decorations: vscode.DecorationOptions[] = [];

  // Regex to match className="..." or class="..."
  const classRegex = /(?:class(?:Name)?=["'`])(.*?)["'`]/g;
  let match;

  while ((match = classRegex.exec(text)) !== null) {
    const classString = match[1];
    const classStartPos = match.index + match[0].indexOf(classString);
    
    // Split by spaces to get individual classes
    const classes = classString.split(/\s+/);
    let currentPos = classStartPos;

    for (const cls of classes) {
      const trimmedClass = cls.trim();
      
      if (trimmedClass && tailwindToBootstrap[trimmedClass]) {
        const bootstrapClass = tailwindToBootstrap[trimmedClass];
        const startPos = editor.document.positionAt(currentPos);
        const endPos = editor.document.positionAt(currentPos + trimmedClass.length);

        const decoration: vscode.DecorationOptions = {
          range: new vscode.Range(startPos, endPos),
          hoverMessage: `**Bootstrap equivalent:** \`${bootstrapClass}\`\n\n---\n\nTailwind: \`${trimmedClass}\` → Bootstrap: \`${bootstrapClass}\``
        };

        decorations.push(decoration);
      }
      
      // Move position forward (class length + space)
      currentPos += trimmedClass.length + 1;
    }
  }

  editor.setDecorations(decorationType, decorations);
}

export function deactivate() {
  if (decorationType) {
    decorationType.dispose();
  }
}