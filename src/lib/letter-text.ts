// Letter text helpers. The server decrypts and sends `content` only after the delivery date.
export interface ReadableLetter {
  content?: string | null;
  deliverAt?: string | null;
}

export const SEALED_MESSAGE = 'This letter is sealed until its delivery date.';

export function hasReadableContent(letter: ReadableLetter): boolean {
  return letter.content != null;
}

export async function resolveLetterText(letter: ReadableLetter): Promise<string> {
  const due = letter.deliverAt ? new Date(letter.deliverAt).getTime() : NaN;
  if (!Number.isNaN(due) && due > Date.now()) return SEALED_MESSAGE;

  if (letter.content != null) return letter.content;

  return "This letter can't be opened right now. Please try again later.";
}
