// profile-photo.ts - client-side checks, compression and upload for the profile photo.
// Flow: check file -> compress -> upload to UploadThing ("profilePhoto" route) -> return the link.
// The link is then saved with the `updateMyProfilePhoto` mutation (see hooks/use-user.ts).
import imageCompression from "browser-image-compression";
import { uploadFiles } from "@/lib/uploadthing";

// Must match the API (PROFILE_PHOTO_MAX_BYTES) and the UploadThing "profilePhoto" route (4MB).
export const PROFILE_PHOTO_MAX_BYTES = 4 * 1024 * 1024;
// Phone photos can be big; they are compressed before upload, so allow a larger source file.
const SOURCE_MAX_BYTES = 20 * 1024 * 1024;

// Same list the API accepts (SVG is not allowed)
export const PROFILE_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
];
export const PROFILE_PHOTO_ACCEPT = PROFILE_PHOTO_TYPES.join(",");

const COMPRESSION_OPTIONS = {
  maxSizeMB: 0.5,
  maxWidthOrHeight: 800,
  useWebWorker: true,
};

/** Returns an error message, or null when the file can be used. */
export function checkProfilePhotoFile(file: File): string | null {
  if (!PROFILE_PHOTO_TYPES.includes(file.type)) {
    return "Please choose a JPG, PNG, WebP, GIF or AVIF image.";
  }
  if (file.size > SOURCE_MAX_BYTES) {
    return "This image is too large. Please choose one under 20 MB.";
  }
  return null;
}

async function prepare(file: File): Promise<File> {
  // GIFs are left as they are, so animated ones keep working
  if (file.type === "image/gif") return file;

  try {
    const blob = await imageCompression(file, COMPRESSION_OPTIONS);
    if (blob.size >= file.size) return file;
    return new File([blob], file.name, {
      type: file.type,
      lastModified: Date.now(),
    });
  } catch {
    // If compression fails, try the original file
    return file;
  }
}

/** Compresses (if possible) and uploads the photo; returns the UploadThing link. */
export async function uploadProfilePhoto(file: File): Promise<string> {
  const problem = checkProfilePhotoFile(file);
  if (problem) throw new Error(problem);

  const prepared = await prepare(file);
  if (prepared.size > PROFILE_PHOTO_MAX_BYTES) {
    throw new Error("This photo is too large (max 4 MB). Please choose a smaller one.");
  }

  const res = await uploadFiles("profilePhoto", { files: [prepared] });
  const uploaded = res?.[0];
  const url = uploaded?.serverData?.url || uploaded?.url;
  if (!url) throw new Error("Upload failed. Please try again.");
  return url;
}
