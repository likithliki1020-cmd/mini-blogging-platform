"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit     from "@tiptap/starter-kit";
import Placeholder    from "@tiptap/extension-placeholder";
import TextAlign      from "@tiptap/extension-text-align";
import Highlight      from "@tiptap/extension-highlight";
import CharacterCount from "@tiptap/extension-character-count";
import Image          from "@tiptap/extension-image";
import Link           from "@tiptap/extension-link";
import Underline      from "@tiptap/extension-underline";

import { BlogEditorToolbar } from "./blog-editor-toolbar";

interface BlogEditorProps {
  content  : string;
  onChange : (html: string) => void;
}

export function BlogEditor({ content, onChange }: BlogEditorProps) {
  const editor = useEditor({
    immediatelyRender : false,
    extensions: [
      StarterKit.configure({
        codeBlock : false,
        // Exclude these from StarterKit — we add configured versions below
        // to avoid "Duplicate extension names" warning
        dropcursor: false,
      }),
      Placeholder.configure({
        placeholder: "Tell your story…",
      }),
      // Add our own configured versions
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight.configure({ multicolor: false }),
      CharacterCount,
      Link.configure({
        openOnClick : false,
        autolink    : true,
      }),
      Image.configure({
        inline       : false,
        allowBase64  : false,
      }),
    ],
    content,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: { class: "outline-none" },
    },
  });

  const wordCount = editor?.storage.characterCount?.words() ?? 0;

  return (
    <div className="tiptap-editor border border-border">
      <BlogEditorToolbar editor={editor} />
      <div className="min-h-[480px] px-6 py-5">
        <EditorContent editor={editor} />
      </div>
      <div className="border-t border-border px-6 py-2 text-right">
        <span className="text-xs text-muted-foreground">
          {wordCount.toLocaleString()}{" "}
          {wordCount === 1 ? "word" : "words"}
        </span>
      </div>
    </div>
  );
}