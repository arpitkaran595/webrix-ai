"use client"

import { useEffect, useRef, useState } from "react"

interface EditableTextProps {
    initialValue: string
    as?: string
    className?: string
    onChange?: (value: string) => void
}

export function EditableText({ initialValue, as = "p", className, onChange }: EditableTextProps) {
    const [content, setContent] = useState(initialValue)
    const Tag = as as any

    const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
        const newValue = e.currentTarget.innerText
        if (newValue !== content) {
            setContent(newValue)
            onChange?.(newValue)
        }
    }

    return (
        <Tag
            contentEditable
            suppressContentEditableWarning
            onBlur={handleBlur}
            className={`${className} outline-none focus:ring-2 focus:ring-primary/50 focus:bg-primary/5 rounded px-1 transition-all cursor-text hover:bg-black/5`}
        >
            {initialValue}
        </Tag>
    )
}
