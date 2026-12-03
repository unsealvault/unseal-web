import imageCompression from 'browser-image-compression';

import { uploadFiles } from '@/lib/uploadthing';

export interface UploadedAttachments {
  images: string[];
  audio: string[];
  videos: string[];
  files: string[];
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

/** Compresses images, uploads everything, and groups the URLs by media type. */
export async function prepareAndUploadAttachments(
  attachedFiles: File[],
): Promise<UploadedAttachments> {
  const result: UploadedAttachments = {
    images: [],
    audio: [],
    videos: [],
    files: [],
  };

  if (attachedFiles.length === 0) return result;

  const preparedFiles = await Promise.all(attachedFiles.map(compressIfImage));

  const uploadRes = await uploadFiles('letterAttachment', {
    files: preparedFiles,
  });

  uploadRes.forEach((uploaded: { url: string }, index: number) => {
    const fileType = preparedFiles[index]?.type || '';

    if (fileType.startsWith('image/')) {
      result.images.push(uploaded.url);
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
