// src/app/api/uploadthing/core.ts
import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  // Limit: 10 files, 50 MB total (checked in the form and API; here only per-type caps; UploadThing needs power-of-2 values, so 64MB near 50 MB).
  // pdf/doc/docx/txt/zip files fall under "blob" (anything not image/audio/video/pdf).
  letterAttachment: f({
    image: { maxFileSize: "16MB", maxFileCount: 10 },
    audio: { maxFileSize: "64MB", maxFileCount: 10 },
    video: { maxFileSize: "64MB", maxFileCount: 10 },
    pdf: { maxFileSize: "64MB", maxFileCount: 10 },
    blob: { maxFileSize: "64MB", maxFileCount: 10 },
  }).onUploadComplete(async ({ file }) => {
    return { url: file.ufsUrl };
  }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;