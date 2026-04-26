"use client";

import type { Editor } from "@tiptap/react";
import {
  Bold, Italic, Underline, Strikethrough,
  Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, Code, Minus,
  AlignLeft, AlignCenter, AlignRight,
  Highlighter, Link as LinkIcon, Image as ImageIcon,
  Undo, Redo,
} from "lucide-react";
import { Toggle }  from "@/components/ui/toggle";
import { Separator } from "@/components/ui/separator";
import { cn }     from "@/lib/utils";

interface ToolbarProps { editor: Editor | null }

export function BlogEditorToolbar({ editor }: ToolbarProps) {
  if (!editor) return null;

  function addLink() {
    const url = window.prompt("Enter URL:");
    if (!url) return;
    editor!.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }

  function addImage() {
    const url = window.prompt("Enter image URL:");
    if (!url) return;
    editor!.chain().focus().setImage({ src: url }).run();
  }

  const btn = (active: boolean) =>
    cn("h-8 w-8 rounded-none", active && "bg-muted text-foreground");

  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b border-border bg-card p-2">
      {/* History */}
      <Toggle size="sm" className={btn(false)} onClick={() => editor.chain().focus().undo().run()} aria-label="Undo">
        <Undo className="h-3.5 w-3.5" />
      </Toggle>
      <Toggle size="sm" className={btn(false)} onClick={() => editor.chain().focus().redo().run()} aria-label="Redo">
        <Redo className="h-3.5 w-3.5" />
      </Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Headings */}
      <Toggle size="sm" className={btn(editor.isActive("heading", { level: 1 }))} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} aria-label="H1">
        <Heading1 className="h-3.5 w-3.5" />
      </Toggle>
      <Toggle size="sm" className={btn(editor.isActive("heading", { level: 2 }))} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} aria-label="H2">
        <Heading2 className="h-3.5 w-3.5" />
      </Toggle>
      <Toggle size="sm" className={btn(editor.isActive("heading", { level: 3 }))} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} aria-label="H3">
        <Heading3 className="h-3.5 w-3.5" />
      </Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Marks */}
      <Toggle size="sm" className={btn(editor.isActive("bold"))}          onClick={() => editor.chain().focus().toggleBold().run()}          aria-label="Bold">        <Bold          className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive("italic"))}        onClick={() => editor.chain().focus().toggleItalic().run()}        aria-label="Italic">      <Italic        className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive("underline"))}     onClick={() => editor.chain().focus().toggleUnderline().run()}     aria-label="Underline">   <Underline     className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive("strike"))}        onClick={() => editor.chain().focus().toggleStrike().run()}        aria-label="Strike">      <Strikethrough className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive("highlight"))}     onClick={() => editor.chain().focus().toggleHighlight().run()}     aria-label="Highlight">   <Highlighter   className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive("code"))}          onClick={() => editor.chain().focus().toggleCode().run()}          aria-label="Inline code"> <Code          className="h-3.5 w-3.5" /></Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Lists & blocks */}
      <Toggle size="sm" className={btn(editor.isActive("bulletList"))}    onClick={() => editor.chain().focus().toggleBulletList().run()}    aria-label="Bullet list">   <List          className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive("orderedList"))}   onClick={() => editor.chain().focus().toggleOrderedList().run()}   aria-label="Ordered list">  <ListOrdered   className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive("blockquote"))}    onClick={() => editor.chain().focus().toggleBlockquote().run()}    aria-label="Blockquote">     <Quote         className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(false)} onClick={() => editor.chain().focus().setHorizontalRule().run()} aria-label="Rule"><Minus className="h-3.5 w-3.5" /></Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Align */}
      <Toggle size="sm" className={btn(editor.isActive({ textAlign: "left" }))}   onClick={() => editor.chain().focus().setTextAlign("left").run()}   aria-label="Left">   <AlignLeft   className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive({ textAlign: "center" }))} onClick={() => editor.chain().focus().setTextAlign("center").run()} aria-label="Center"> <AlignCenter className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(editor.isActive({ textAlign: "right" }))}  onClick={() => editor.chain().focus().setTextAlign("right").run()}  aria-label="Right">  <AlignRight  className="h-3.5 w-3.5" /></Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Media */}
      <Toggle size="sm" className={btn(editor.isActive("link"))}  onClick={addLink}  aria-label="Link">  <LinkIcon  className="h-3.5 w-3.5" /></Toggle>
      <Toggle size="sm" className={btn(false)}                    onClick={addImage} aria-label="Image"> <ImageIcon className="h-3.5 w-3.5" /></Toggle>
    </div>
  );
}