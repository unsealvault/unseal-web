// frontend/src/lib/upload-helper.ts
import envconfig from "@/config/envConfig";

export async function uploadFileToR2(file: File): Promise<string> { 
  const graphqlEndpoint = envconfig.graphqlApi as string;

  // 1. Get an authorized upload link from the backend
  const res = await fetch(graphqlEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: `
        mutation GetUploadUrl($filename: String!, $contentType: String!) {
          getPresignedUrl(filename: $filename, contentType: $contentType) {
            uploadUrl
            publicUrl
          }
        }
      `,
      variables: {
        filename: file.name,
        contentType: file.type,
      },
    }),
  });

  const { data } = await res.json();
  const { uploadUrl, publicUrl } = data.getPresignedUrl;

  // 2. PUT directly from the browser to Cloudflare R2 (bypasses backend memory)
  await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: file,
  });

  return publicUrl;
}