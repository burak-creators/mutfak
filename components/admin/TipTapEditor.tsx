'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import Placeholder from '@tiptap/extension-placeholder'
import { useEffect, useCallback } from 'react'

interface Props {
  content: string
  onChange: (html: string) => void
  placeholder?: string
  minHeight?: string
}

type ToolbarButton = {
  type: 'button'
  label: string
  title: string
  action: (editor: ReturnType<typeof useEditor>) => void
  isActive?: (editor: ReturnType<typeof useEditor>) => boolean
} | {
  type: 'divider'
}

export default function TipTapEditor({ content, onChange, placeholder = 'Yazmaya başlayın...', minHeight = '400px' }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Image.configure({ inline: false, allowBase64: true }),
      Link.configure({ openOnClick: false, HTMLAttributes: { class: 'text-accent underline' } }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Highlight.configure({ multicolor: false }),
      Placeholder.configure({ placeholder }),
    ],
    content,
    editorProps: {
      attributes: {
        class: `tiptap-content outline-none min-h-[${minHeight}] p-4`,
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
  })

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content, false)
    }
  }, [content, editor])

  const addImage = useCallback(() => {
    const url = window.prompt('Görsel URL\'si girin:')
    if (url && editor) editor.chain().focus().setImage({ src: url }).run()
  }, [editor])

  const setLink = useCallback(() => {
    const url = editor?.getAttributes('link').href
    const newUrl = window.prompt('URL girin:', url)
    if (newUrl === null) return
    if (newUrl === '') {
      editor?.chain().focus().extendMarkRange('link').unsetLink().run()
    } else {
      editor?.chain().focus().extendMarkRange('link').setLink({ href: newUrl }).run()
    }
  }, [editor])

  if (!editor) return null

  const toolbarGroups: ToolbarButton[][] = [
    [
      { type: 'button', label: 'H1', title: 'Başlık 1', action: e => e?.chain().focus().toggleHeading({ level: 1 }).run(), isActive: e => !!e?.isActive('heading', { level: 1 }) },
      { type: 'button', label: 'H2', title: 'Başlık 2', action: e => e?.chain().focus().toggleHeading({ level: 2 }).run(), isActive: e => !!e?.isActive('heading', { level: 2 }) },
      { type: 'button', label: 'H3', title: 'Başlık 3', action: e => e?.chain().focus().toggleHeading({ level: 3 }).run(), isActive: e => !!e?.isActive('heading', { level: 3 }) },
    ],
    [
      { type: 'button', label: 'B', title: 'Kalın', action: e => e?.chain().focus().toggleBold().run(), isActive: e => !!e?.isActive('bold') },
      { type: 'button', label: 'I', title: 'İtalik', action: e => e?.chain().focus().toggleItalic().run(), isActive: e => !!e?.isActive('italic') },
      { type: 'button', label: 'U', title: 'Altı Çizili', action: e => e?.chain().focus().toggleUnderline().run(), isActive: e => !!e?.isActive('underline') },
      { type: 'button', label: '≡', title: 'Alıntı', action: e => e?.chain().focus().toggleBlockquote().run(), isActive: e => !!e?.isActive('blockquote') },
    ],
    [
      { type: 'button', label: '•—', title: 'Madde İmi', action: e => e?.chain().focus().toggleBulletList().run(), isActive: e => !!e?.isActive('bulletList') },
      { type: 'button', label: '1.', title: 'Sıralı Liste', action: e => e?.chain().focus().toggleOrderedList().run(), isActive: e => !!e?.isActive('orderedList') },
    ],
    [
      { type: 'button', label: '←', title: 'Sola Hizala', action: e => e?.chain().focus().setTextAlign('left').run(), isActive: e => !!e?.isActive({ textAlign: 'left' }) },
      { type: 'button', label: '—', title: 'Ortala', action: e => e?.chain().focus().setTextAlign('center').run(), isActive: e => !!e?.isActive({ textAlign: 'center' }) },
      { type: 'button', label: '→', title: 'Sağa Hizala', action: e => e?.chain().focus().setTextAlign('right').run(), isActive: e => !!e?.isActive({ textAlign: 'right' }) },
    ],
    [
      { type: 'button', label: '🔗', title: 'Bağlantı', action: () => setLink() },
      { type: 'button', label: '🖼', title: 'Görsel URL', action: () => addImage() },
    ],
    [
      { type: 'button', label: '↩', title: 'Geri Al', action: e => e?.chain().focus().undo().run() },
      { type: 'button', label: '↪', title: 'İleri Al', action: e => e?.chain().focus().redo().run() },
    ],
  ]

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-bg-secondary focus-within:border-accent/40 transition-colors">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-border bg-bg-tertiary">
        {toolbarGroups.map((group, gi) => (
          <div key={gi} className="flex items-center gap-0.5">
            {gi > 0 && <div className="w-px h-5 bg-border mx-1" />}
            {group.map((item, bi) => {
              if (item.type === 'divider') return <div key={bi} className="w-px h-5 bg-border mx-1" />
              const active = item.isActive?.(editor)
              return (
                <button
                  key={bi}
                  type="button"
                  title={item.title}
                  onClick={() => item.action(editor)}
                  className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold transition-all ${
                    active
                      ? 'bg-accent text-white'
                      : 'text-fg-muted hover:text-fg hover:bg-bg'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      {/* Editor */}
      <EditorContent editor={editor} />
    </div>
  )
}
