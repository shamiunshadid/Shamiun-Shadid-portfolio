"use client";

import { useState, useEffect } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import {LexicalErrorBoundary} from '@lexical/react/LexicalErrorBoundary';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table';
import { ListItemNode, ListNode } from '@lexical/list';
import { CodeHighlightNode, CodeNode } from '@lexical/code';
import { AutoLinkNode, LinkNode } from '@lexical/link';
import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import { TRANSFORMERS } from '@lexical/markdown';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { FORMAT_TEXT_COMMAND, FORMAT_ELEMENT_COMMAND } from 'lexical';
import { $generateHtmlFromNodes } from '@lexical/html';
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { Card } from "@/components/ui/card";
import {
  Bold,
  Italic,
  Underline,
  Code,
  Quote,
  List,
  ListOrdered,
  Heading1,
  Heading2,
} from "lucide-react";

// Toolbar plugin for rich text editor
function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  
  return (
    <div className="flex flex-wrap gap-1 p-2 border-b border-gray-200 bg-gray-50 rounded-t-lg">
      <Toggle
        onPressedChange={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")}
        aria-label="Format Bold"
      >
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")}
        aria-label="Format Italic"
      >
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")}
        aria-label="Format Underline"
      >
        <Underline className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "code")}
        aria-label="Format Code"
      >
        <Code className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.update(() => {
          const selection = window.getSelection();
          if (selection !== null) {
            document.execCommand('formatBlock', false, 'h1');
          }
        })}
        aria-label="Heading 1"
      >
        <Heading1 className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.update(() => {
          const selection = window.getSelection();
          if (selection !== null) {
            document.execCommand('formatBlock', false, 'h2');
          }
        })}
        aria-label="Heading 2"
      >
        <Heading2 className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "insertOrderedList")}
        aria-label="Insert Ordered List"
      >
        <ListOrdered className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "insertUnorderedList")}
        aria-label="Insert Unordered List"
      >
        <List className="h-4 w-4" />
      </Toggle>
      <Toggle
        onPressedChange={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "insertQuote")}
        aria-label="Insert Quote"
      >
        <Quote className="h-4 w-4" />
      </Toggle>
    </div>
  );
}

// HTML Export Plugin
function HtmlExportPlugin({ onHtmlChange }) {
  const [editor] = useLexicalComposerContext();

  return (
    <OnChangePlugin
      onChange={(editorState) => {
        editorState.read(() => {
          const htmlString = $generateHtmlFromNodes(editor, null);
          onHtmlChange(htmlString);
        });
      }}
    />
  );
}

// Lexical editor theme
const theme = {
  heading: {
    h1: "text-2xl font-bold mt-4 mb-2",
    h2: "text-xl font-bold mt-4 mb-2",
    h3: "text-lg font-bold mt-4 mb-2",
  },
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
    code: "bg-gray-100 rounded px-1 py-0.5 font-mono text-sm",
  },
  list: {
    listitem: "ml-4",
    nested: {
      listitem: "ml-8",
    },
    ol: "list-decimal",
    ul: "list-disc",
  },
  quote: "border-l-4 border-gray-300 pl-4 italic my-2",
};

function onError(error) {
  console.error('Lexical Editor Error:', error);
}

const initialConfig = {
  namespace: "ProjectEditor",
  theme,
  onError,
  nodes: [
    HeadingNode,
    ListNode,
    ListItemNode,
    QuoteNode,
    CodeNode,
    CodeHighlightNode,
    TableNode,
    TableCellNode,
    TableRowNode,
    AutoLinkNode,
    LinkNode,
  ],
};

export default function LexicalEditor({ onContentChange }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="min-h-[300px] border border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center">
        <p>Loading editor...</p>
      </div>
    );
  }

  return (
    <Card>
      <LexicalComposer initialConfig={initialConfig}>
        <ToolbarPlugin />
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable className="min-h-[300px] p-4  rounded-b-lg focus:outline-none prose max-w-none" />
            }
            placeholder={
              <div className="absolute top-4 left-5 text-gray-400 pointer-events-none">
                Start writing your project details...
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>
        <HistoryPlugin />
        <AutoFocusPlugin />
        <ListPlugin />
        <LinkPlugin />
        <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
        <HtmlExportPlugin onHtmlChange={onContentChange} />
      </LexicalComposer>
    </Card>
  );
}