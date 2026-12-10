import imageCompression from 'browser-image-compression';

import { uploadFiles } from '@/lib/uploadthing';

/** Sealing steps: prepare (compress images) → upload → final seal */
export type SealPhase = 'preparing' | 'uploading' | 'finalizing';

export interface AttachmentCallbacks {
  onPhase?: (phase: SealPhase) => void;
  /** Upload progress (0–100) per file, in the same order as `attachedFiles` */
  onProgress?: (progress: number[]) => void;
}

export interface UploadedAttachments {
  images: string[];
  audio: string[];
  videos: string[];
  files: string[];
  /**
   * Original size (bytes) of each image before compression, in the same order as `images`.
   * The user sees and points use this size; the compressed image is what gets uploaded.
   */
  imageOriginalSizes: number[];
}

const COMPRESSION_OPTIONS = {
  maxSizeMB: 0.4,
  maxWidthOrHeight: 1920,
  useWebWorker: true,
};

async function compressIfImage(file: File): Promise<File> {
  if (!file.type.startsWith('image/')) return file;

  try {
    const compressedBlob = await imageCompression(file, COMPRESSION_OPTIONS);

    return new File([compressedBlob], file.name, {
      type: file.type,
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
}

/** Compresses images, uploads everything, and groups the URLs by media type (plus each image's original size). */
export async function prepareAndUploadAttachments(
  attachedFiles: File[],
  callbacks: AttachmentCallbacks = {},
): Promise<UploadedAttachments> {
  const result: UploadedAttachments = {
    images: [],
    audio: [],
    videos: [],
    files: [],
    imageOriginalSizes: [],
  };

  if (attachedFiles.length === 0) return result;

  callbacks.onPhase?.('preparing');
  const preparedFiles = await Promise.all(attachedFiles.map(compressIfImage));

  const progress = preparedFiles.map(() => 0);
  callbacks.onPhase?.('uploading');
  callbacks.onProgress?.([...progress]);

  const uploadRes = await uploadFiles('letterAttachment', {
    files: preparedFiles,
    onUploadProgress: ({ file, progress: pct }) => {
      const i = preparedFiles.indexOf(file);
      if (i < 0) return;
      progress[i] = Math.max(0, Math.min(100, Math.round(pct)));
      callbacks.onProgress?.([...progress]);
    },
  });
  callbacks.onProgress?.(preparedFiles.map(() => 100));

  uploadRes.forEach((uploaded: { url: string }, index: number) => {
    const fileType = preparedFiles[index]?.type || '';

    if (fileType.startsWith('image/')) {
      result.images.push(uploaded.url);
      // Original file sizes before compression (same order as preparedFiles and attachedFiles)
      result.imageOriginalSizes.push(attachedFiles[index].size);
    } else if (fileType.startsWith('audio/')) {
      result.audio.push(uploaded.url);
    } else if (fileType.startsWith('video/')) {
      result.videos.push(uploaded.url);
    } else {
      result.files.push(uploaded.url);
    }
  });

  return result;
}
