"use client";

import { useId, useState } from "react";
import { FilePlus2, FolderOpen, Plus } from "lucide-react";

interface DropzoneProps {
  onFiles: (files: FileList) => void;
  /** File input accept attribute, e.g. ".pdf" or "image/jpeg,image/png". */
  accept: string;
  multiple?: boolean;
  title: string;
  hint: string;
  /** Renders the slim "add more" bar instead of the full panel. */
  compact?: boolean;
  disabled?: boolean;
}

/**
 * The one upload control used by every PDF tool.
 *
 * It is a real <label> wrapping a file input rather than a click-handled div,
 * so it is reachable by keyboard and announced properly, and drag-and-drop is
 * layered on top for mouse users.
 */
export default function Dropzone({
  onFiles,
  accept,
  multiple = false,
  title,
  hint,
  compact = false,
  disabled = false,
}: DropzoneProps) {
  const inputId = useId();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
    if (disabled) return;
    if (event.dataTransfer.files?.length) onFiles(event.dataTransfer.files);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files?.length) onFiles(event.target.files);
    // Reset so picking the same file twice still fires a change event.
    event.target.value = "";
  };

  const dropHandlers = {
    onDragOver: (event: React.DragEvent) => {
      event.preventDefault();
      if (!disabled) setIsDragOver(true);
    },
    onDragLeave: () => setIsDragOver(false),
    onDrop: handleDrop,
  };

  const input = (
    <input
      id={inputId}
      type="file"
      accept={accept}
      multiple={multiple}
      onChange={handleChange}
      disabled={disabled}
      aria-describedby={compact ? undefined : `${inputId}-hint`}
      className="peer sr-only"
    />
  );

  if (compact) {
    return (
      <div {...dropHandlers}>
        {input}
        <label
          htmlFor={inputId}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-custom-sm border border-dashed px-4 py-3 text-sm font-medium transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary peer-focus-visible:outline-offset-2 ${
            isDragOver
              ? "border-pdf-accent bg-pdf-surface text-pdf-accent"
              : "border-border-custom bg-surface text-text-2 hover:border-pdf-accent-soft hover:text-text-custom"
          } ${disabled ? "pointer-events-none opacity-50" : ""}`}
        >
          <Plus size={15} aria-hidden="true" />
          {title}
        </label>
      </div>
    );
  }

  return (
    <div {...dropHandlers}>
      {input}
      <label
        htmlFor={inputId}
        className={`group flex cursor-pointer flex-col items-center gap-2.5 rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary peer-focus-visible:outline-offset-2 sm:px-6 sm:py-9 ${
          isDragOver
            ? "border-pdf-accent bg-pdf-surface"
            : "border-[#dce1ef] bg-[#f8f9ff] hover:border-pdf-accent-soft"
        } ${disabled ? "pointer-events-none opacity-50" : ""}`}
      >
        <span className="flex size-12 items-center justify-center rounded-xl bg-pdf-surface text-pdf-accent" aria-hidden="true">
          <FilePlus2 size={24} />
        </span>
        <span className="text-lg font-semibold text-text-custom">{title}</span>
        <span className="inline-flex min-h-11 items-center gap-2 rounded-custom-sm bg-pdf-accent px-4 text-sm font-semibold text-white group-hover:bg-pdf-accent-hover">
          <FolderOpen size={16} aria-hidden="true" />
          {multiple ? "Choose files" : "Choose PDF"}
        </span>
      </label>
      <p id={`${inputId}-hint`} className="mt-2 text-center text-xs text-text-2">{hint}</p>
    </div>
  );
}
