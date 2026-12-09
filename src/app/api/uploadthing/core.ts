// src/app/api/uploadthing/core.ts
import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  // সীমা: সব মিলিয়ে ১০টি ফাইল, মোট ৫০ MB (ফর্ম ও API-তে যাচাই হয়; এখানে প্রতি ধরনের উপরের সীমা; UploadThing-এ ২-এর ঘাতের মান লাগে, তাই ৫০ MB-এর কাছাকাছি ৬৪MB)।
  // pdf/doc/docx/txt/zip ধরনের ফাইল "blob"-এ পড়ে (image/audio/video/pdf না মিললে blob)।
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