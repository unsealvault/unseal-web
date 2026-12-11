// components/media-uploader.tsx
'use client';

import { toast } from '@/lib/toast';
import { ChangeEvent, useRef } from 'react';
import {
  BYTES_PER_MB,
  MAX_ATTACHMENT_FILES,
  MAX_ATTACHMENT_MB,
  getAttachmentPoints,
  totalAttachmentBytes,
} from '@/lib/letter-pricing';
import {
  ImagePlus,
  Music2,
  Video,
  FileText,
  X,
} from 'lucide-react';

interface MediaUploaderProps {
  attachedFiles: File[];
  onFilesChange: (files: File[]) => void;
}

type MediaType = 'image' | 'audio' | 'video' | 'file';

// Per-file limit. The real limit is 10 files and 50 MB total (same as the pricing calculator).
// Images are compressed before upload (prepare-attachments.ts); the user and points use the original size.
const SIZE_LIMITS = {
  video: MAX_ATTACHMENT_MB * BYTES_PER_MB,
  audio: MAX_ATTACHMENT_MB * BYTES_PER_MB,
  file: MAX_ATTACHMENT_MB * BYTES_PER_MB,
  image: 16 * BYTES_PER_MB,
};

const MEDIA_CONFIG = {
  image: {
    label: 'Add Image',
    accept: 'image/jpeg,image/png,image/webp,image/gif',
    icon: ImagePlus,
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'hover:border-blue-500/50 dark:hover:border-blue-500/40',
  },

  audio: {
    label: 'Add Audio',
    accept: 'audio/mpeg,audio/wav,audio/mp4,audio/x-m4a',
    icon: Music2,
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'hover:border-purple-500/50 dark:hover:border-purple-500/40',
  },

  video: {
    label: 'Add Video',
    accept: 'video/mp4,video/quicktime,video/webm',
    icon: Video,
    color: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-500/10',
    border: 'hover:border-red-500/50 dark:hover:border-red-500/40',
  },

  file: {
    label: 'Add File',
    accept: '.pdf,.doc,.docx,.txt,.zip',
    icon: FileText,
    color: 'text-yellow-700 dark:text-yellow-400',
    bg: 'bg-yellow-500/15 dark:bg-yellow-500/10',
    border: 'hover:border-yellow-600/50 dark:hover:border-yellow-500/40',
  },
};

function getFileType(file: File): MediaType {
  if (file.type.startsWith('image/')) {
    return 'image';
  }

  if (file.type.startsWith('audio/')) {
    return 'audio';
  }

  if (file.type.startsWith('video/')) {
    return 'video';
  }

  return 'file';
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaUploader({
  attachedFiles,
  onFilesChange,
}: MediaUploaderProps) {
  const inputRefs = {
    image: useRef<HTMLInputElement>(null),
    audio: useRef<HTMLInputElement>(null),
    video: useRef<HTMLInputElement>(null),
    file: useRef<HTMLInputElement>(null),
  };

  /**
   * No per-type count limits, same as the pricing calculator:
   * max 10 files and 50 MB total across all types (matches the API).
   */
  const totalRemaining = MAX_ATTACHMENT_FILES - attachedFiles.length;
  const totalBytes = totalAttachmentBytes(attachedFiles);
  const totalLimitBytes = MAX_ATTACHMENT_MB * BYTES_PER_MB;

  const handleSelect = (
    type: MediaType,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) {
      return;
    }

    if (totalRemaining <= 0) {
      toast.warning(`You can attach up to ${MAX_ATTACHMENT_FILES} files in total.`);
      event.target.value = '';
      return;
    }

    // Check per-file size and total size
    const validFiles: File[] = [];
    let runningBytes = totalBytes;

    for (const file of files) {
      if (file.size > SIZE_LIMITS[type]) {
        toast.error(
          `"${file.name}" is too large! Maximum allowed size for ${type} is ${formatFileSize(
            SIZE_LIMITS[type],
          )}.`,
        );
        continue;
      }

      const nextBytes = runningBytes + file.size;

      if (nextBytes > totalLimitBytes) {
        toast.error(
          `"${file.name}" can't be added: all attachments together can be at most ${MAX_ATTACHMENT_MB} MB.`,
        );
        continue;
      }

      runningBytes = nextBytes;
      validFiles.push(file);
    }

    const selectedFiles = validFiles.slice(0, totalRemaining);

    if (validFiles.length > totalRemaining) {
      toast.warning(`You can attach up to ${MAX_ATTACHMENT_FILES} files in total.`);
    }

    if (selectedFiles.length > 0) {
      onFilesChange([...attachedFiles, ...selectedFiles]);
    }

    event.target.value = '';
  };

  const removeFile = (index: number) => {
    onFilesChange(
      attachedFiles.filter((_, i) => i !== index),
    );
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div>
        <h3 className="text-sm font-semibold tracking-wide text-zinc-900 dark:text-white">
          Add Media
        </h3>
      </div>

      {/* Media Buttons */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(Object.keys(MEDIA_CONFIG) as MediaType[]).map(
          (type) => {
            const config = MEDIA_CONFIG[type];
            const Icon = config.icon;
            const count = attachedFiles.filter(
              (file) => getFileType(file) === type,
            ).length;

            const isDisabled = totalRemaining <= 0;

            return (
              <div key={type}>
                <input
                  ref={inputRefs[type]}
                  type="file"
                  accept={config.accept}
                  multiple
                  disabled={isDisabled}
                  className="hidden"
                  onChange={(e) =>
                    handleSelect(type, e)
                  }
                />

                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    if (!isDisabled) {
                      inputRefs[type].current?.click();
                    }
                  }}
                  className={`
                    group flex w-full items-center gap-2.5
                    rounded-xl border border-black/10 dark:border-white/10
                    bg-black/[0.03] dark:bg-white/[0.035]
                    px-2.5 py-2.5
                    text-left
                    transition-all duration-200

                    ${isDisabled
                      ? 'cursor-not-allowed opacity-45 dark:opacity-35'
                      : `
                          hover:bg-black/[0.06] dark:hover:bg-white/[0.07]
                          hover:shadow-md dark:hover:shadow-lg
                          ${config.border}
                        `
                    }
                  `}
                >
                  {/* Icon */}
                  <span
                    className={`
                      relative flex size-8 shrink-0
                      items-center justify-center
                      rounded-lg
                      ${config.bg}
                    `}
                  >
                    <Icon
                      className={`h-4 w-4 ${config.color}`}
                    />
                  </span>

                  {/* Label */}
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-normal text-zinc-800 dark:text-white/90">
                      {config.label}
                    </span>

                    <span className="mt-0.5 block text-[10px] text-zinc-600 dark:text-white/35">
                      {count} added
                    </span>
                  </span>
                </button>
              </div>
            );
          },
        )}
      </div>

      {/* Selected Files */}
      {attachedFiles.length > 0 && (
        <div className="rounded-xl border border-black/10 bg-black/[0.03] p-2.5 dark:border-white/10 dark:bg-black/20">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600 dark:text-white/40">
              Selected Files
            </span>

            <span className="text-[10px] text-zinc-500 dark:text-white/30">
              {attachedFiles.length}/{MAX_ATTACHMENT_FILES} files ·{' '}
              {formatFileSize(totalBytes)} / {MAX_ATTACHMENT_MB} MB ·{' '}
              {getAttachmentPoints({
                totalFiles: attachedFiles.length,
                sizeMB: Math.ceil(totalBytes / BYTES_PER_MB),
              })}{' '}
              pts
            </span>
          </div>

          <div className="space-y-1.5">
            {attachedFiles.map((file, index) => {
              const type = getFileType(file);
              const config = MEDIA_CONFIG[type];
              const Icon = config.icon;

              return (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-2 rounded-lg border border-black/5 bg-white/70 px-2.5 py-2 dark:border-white/5 dark:bg-white/[0.025]"
                >
                  {/* File Icon */}
                  <span
                    className={`
                      flex h-7 w-7 shrink-0
                      items-center justify-center
                      rounded-md
                      ${config.bg}
                    `}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 ${config.color}`}
                    />
                  </span>

                  {/* File Info */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs text-zinc-800 dark:text-white/75">
                      {file.name}
                    </p>

                    <p className="text-[9px] text-zinc-600 dark:text-white/30">
                      {formatFileSize(file.size)}
                    </p>
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() =>
                      removeFile(index)
                    }
                    className="flex h-6 w-6 items-center justify-center rounded-md text-zinc-500 transition hover:bg-red-500/10 hover:text-red-600 dark:text-white/30 dark:hover:text-red-400"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};