// src/lib/crypto.ts
export async function decryptLetterContent(
  encryptedBase64: string,
  secretPass: string
): Promise<string> {
  const binaryData = Uint8Array.from(atob(encryptedBase64), (c) => c.charCodeAt(0));

  // First 16 bytes are the salt, next 12 bytes the IV
  const salt = binaryData.slice(0, 16);
  const iv = binaryData.slice(16, 28);
  const data = binaryData.slice(28);

  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(secretPass),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  const key = await window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );

  const decrypted = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    data
  );

  return new TextDecoder().decode(decrypted);
}

// ⚠️ Keep this value unchanged — needed to decrypt old public letters
export const PUBLIC_LETTER_KEY = 'UNSEAL_PROTOCOL_PUBLIC_VAULT_DECRYPT_2026';

export async function decryptPublicLetter(encryptedBase64: string): Promise<string> {
  try {
    return await decryptLetterContent(encryptedBase64, PUBLIC_LETTER_KEY);
  } catch {
    // If decryption fails, return the original encrypted string
    return encryptedBase64;
  }
}

export interface ReadableLetter {
  content?: string | null;
  encryptedContent?: string | null;
  encryptionMode?: string | null;
  visibility?: string | null;
  recipientEmail?: string | null;
  deliverAt?: string | null;
}

export const SEALED_MESSAGE = 'This letter is sealed until its delivery date.';

export function hasReadableContent(letter: ReadableLetter): boolean {
  return letter.content != null || !!letter.encryptedContent;
}

export async function resolveLetterText(letter: ReadableLetter): Promise<string> {
  const due = letter.deliverAt ? new Date(letter.deliverAt).getTime() : NaN;
  if (!Number.isNaN(due) && due > Date.now()) return SEALED_MESSAGE;

  if (letter.content != null) return letter.content;

  if (letter.encryptionMode === 'server') {
    return "This letter can't be opened right now. Please try again later.";
  }

  if (!letter.encryptedContent) return '';

  try {
    const key =
      letter.visibility === 'public'
        ? PUBLIC_LETTER_KEY
        : (letter.recipientEmail ?? '').trim();
    return await decryptLetterContent(letter.encryptedContent, key);
  } catch {
    return letter.encryptedContent;
  }
}
