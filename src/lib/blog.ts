// src/lib/blog.ts
// Blog content lives here as typed data. Add a new post by appending to POSTS.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  description: string; // used for meta description + card excerpt
  category: string;
  readTime: string;
  publishedAt: string; // ISO date (YYYY-MM-DD)
  updatedAt?: string;
  content: Block[];
}

export const SITE_URL = 'https://unsealme.com';
export const BLOG_AUTHOR = 'The UnSeal Team';

export const POSTS: BlogPost[] = [
  {
    slug: 'how-to-write-a-letter-to-your-future-self',
    title: 'How to Write a Letter to Your Future Self',
    description:
      'A practical guide to writing a letter you will actually be glad to open years from now, with prompts, structure and common mistakes to avoid.',
    category: 'Guides',
    readTime: '5 min read',
    publishedAt: '2026-11-18',
    content: [
      {
        type: 'p',
        text: 'A letter to your future self is one of the simplest ways to capture who you are right now. The hard part is rarely the writing itself. It is knowing what to say so that the person who opens it in three, five or ten years finds something worth reading.',
      },
      { type: 'h2', text: 'Start with the present moment' },
      {
        type: 'p',
        text: 'Begin by describing your ordinary life today: where you live, who you spend time with, what a normal Tuesday looks like. These details feel too boring to mention, yet they are exactly what fades first. Future you will not remember the small routines, and they are often the part that brings the most warmth back.',
      },
      { type: 'h2', text: 'Prompts that work well' },
      {
        type: 'ul',
        items: [
          'What are you worried about right now, and how likely do you think it is to matter in five years?',
          'What are you proud of this year that no one else has noticed?',
          'What do you hope will have changed by the time you read this? What do you hope has stayed the same?',
          'Which song, book or show is on repeat for you at the moment?',
          'What advice would you give to yourself if you could only say one sentence?',
        ],
      },
      { type: 'h2', text: 'Ask questions, not only statements' },
      {
        type: 'p',
        text: 'Questions turn a letter into a conversation. Ending with questions such as "Did you finally make the move?" or "Are you still friends with them?" gives your future self something to answer, even if only in their head.',
      },
      { type: 'h2', text: 'Be honest, but be kind' },
      {
        type: 'p',
        text: 'Honesty is what makes these letters valuable. Kindness is what makes them bearable to read. Write the way you would write to a close friend who is going through a long stretch of life: direct, a little humorous, and on their side.',
      },
      { type: 'h2', text: 'A simple structure to follow' },
      {
        type: 'ol',
        items: [
          'Greet your future self and say today’s date and how you are feeling.',
          'Describe your current life in concrete detail.',
          'Share your hopes, fears and open questions.',
          'Make one or two predictions you can check later.',
          'Close with encouragement.',
        ],
      },
      { type: 'h2', text: 'Choosing when it should arrive' },
      {
        type: 'p',
        text: 'Short horizons of one or two years suit goals and personal progress. Longer horizons suit milestones such as graduation, a first job, or a child’s birthday. Pick a date that feels slightly further away than is comfortable. The distance is what gives the letter its weight.',
      },
      { type: 'h2', text: 'Common mistakes' },
      {
        type: 'ul',
        items: [
          'Writing only about goals and leaving out what daily life feels like.',
          'Being so general that the letter could have been written by anyone.',
          'Skipping the date or context, which makes it harder to interpret later.',
          'Waiting for the perfect moment. A rough letter written today beats a perfect one that never gets written.',
        ],
      },
    ],
  },
  {
    slug: 'how-unseal-protects-your-letters',
    title: 'How UnSeal Protects Your Letters: Encryption, Storage and Delivery',
    description:
      'A plain-language explanation of how UnSeal encrypts your letter, what we store, how scheduled delivery works, and what you should keep in mind.',
    category: 'Security',
    readTime: '5 min read',
    publishedAt: '2026-11-12',
    content: [
      {
        type: 'p',
        text: 'People often ask what actually happens to a letter after they press the seal button. This article explains the process step by step, including the limits of what we can and cannot promise.',
      },
      { type: 'h2', text: 'Step 1: Encryption happens before your letter is stored' },
      {
        type: 'p',
        text: 'When you seal a letter, the text is sent to our servers over an encrypted HTTPS connection. The server immediately encrypts it with AES-256-GCM, using a new random 256-bit key generated for that letter alone. That letter key is itself encrypted with a master key that is kept outside the database. Only the encrypted text and the encrypted letter key are stored.',
      },
      { type: 'h2', text: 'Step 2: What our servers store' },
      {
        type: 'p',
        text: 'Our servers store the encrypted text, the encrypted letter key, the scheduled delivery date, and the recipient’s email address, which is needed to notify them. Attached media files are uploaded to a third-party storage provider. Your account details are stored as described in our Privacy Policy.',
      },
      { type: 'h2', text: 'Step 3: Scheduled delivery' },
      {
        type: 'p',
        text: 'A scheduler on our backend checks every minute for letters whose delivery date has passed. When a letter is due, we email the recipient a link to open it. The letter stays sealed until that date. To open it, the recipient logs in with the email address it was sent to, and the server decrypts the letter for them. Each private read is recorded in an audit log.',
      },
      { type: 'h2', text: 'What this protects against' },
      {
        type: 'ul',
        items: [
          'Your letter text is not stored in readable form.',
          'A leaked database or a stolen backup on its own does not reveal the contents of a letter, because the keys are stored separately.',
          'Standard, well-reviewed algorithms are used instead of custom cryptography.',
        ],
      },
      { type: 'h2', text: 'What you should keep in mind' },
      {
        type: 'ul',
        items: [
          'Because the service manages encryption keys and decrypts letters when they are opened, someone who gained full control of our server could read them. We keep the keys apart from the database and log each private read, but those protections have limits.',
          'Letters sealed with our earlier browser-side encryption are still opened in the browser, but they use a weaker scheme: the key is derived from the recipient email or, for public letters, from a publicly known value.',
          'Letters set to public are intended to be shared and are handled differently from private letters.',
          'Delivery depends on the recipient’s email address staying valid. If you plan for ten years ahead, consider using an address you expect to keep.',
          'No online service can guarantee anything for a decade. We recommend keeping a personal copy of anything truly irreplaceable.',
        ],
      },
      {
        type: 'p',
        text: 'If you have questions about how your data is handled, our Privacy Policy covers it in detail, and you can always reach us through the contact page.',
      },
    ],
  },
  {
    slug: 'ideas-for-letters-to-loved-ones-in-the-future',
    title: '12 Ideas for Letters to Send to Loved Ones in the Future',
    description:
      'Scheduled letters make thoughtful gifts. Here are twelve ideas for birthdays, graduations, weddings and other milestones.',
    category: 'Ideas',
    readTime: '4 min read',
    publishedAt: '2026-11-05',
    content: [
      {
        type: 'p',
        text: 'A message that arrives at exactly the right moment can mean more than any physical gift. Here are twelve occasions where a scheduled letter works especially well.',
      },
      {
        type: 'ol',
        items: [
          'A child’s 18th birthday: tell them what you saw in them when they were small.',
          'A graduation: share how proud you are, before they have even started.',
          'A wedding day: a letter to a friend or sibling, delivered on the morning itself.',
          'A first job or big move: encouragement for the nerves that come with new beginnings.',
          'A tough anniversary: a reminder of why you chose each other.',
          'A birth of a first child: words from the future grandparent, delivered when it matters.',
          'A milestone birthday such as 30, 40 or 50: reflections from someone who knew you back then.',
          'A friendship time capsule: write together now and open it in five years.',
          'A team or class reunion: a message from the whole group.',
          'A new year: a letter to arrive on the next January 1st.',
          'A recovery milestone: support delivered on a day that may be difficult.',
          'A letter to yourself: because you are also someone who deserves to be remembered.',
        ],
      },
      { type: 'h2', text: 'Tips for writing them' },
      {
        type: 'p',
        text: 'Mention specific shared memories. Say what you appreciate rather than only what you wish for them. And keep it honest, because the best letters sound like the person who wrote them.',
      },
    ],
  },
  {
    slug: 'why-we-keep-journals-and-time-capsules',
    title: 'Why Writing to the Future Helps Us Understand the Present',
    description:
      'Why reflective writing, journaling and time capsules are so powerful, and how writing for your future self can sharpen how you see today.',
    category: 'Reflections',
    readTime: '4 min read',
    publishedAt: '2026-10-28',
    content: [
      {
        type: 'p',
        text: 'Writing for an audience that does not exist yet changes how you think. When you know someone will read your words years from now, you start to explain, to give context, and to say what really matters.',
      },
      { type: 'h2', text: 'Writing slows thinking down' },
      {
        type: 'p',
        text: 'Putting a thought into a full sentence forces you to decide what you actually mean. Many people find that worries which feel enormous in their heads look smaller, or at least clearer, once they are written down.',
      },
      { type: 'h2', text: 'Memory is less reliable than we think' },
      {
        type: 'p',
        text: 'We tend to remember how things turned out and forget how uncertain they felt at the time. A letter written in the moment preserves the original uncertainty, hopes and reasoning, which can be surprising and humbling when you read it later.',
      },
      { type: 'h2', text: 'Small habits that build the practice' },
      {
        type: 'ul',
        items: [
          'Write one letter a year on the same date.',
          'Keep each letter short enough to finish in one sitting.',
          'Include one prediction and one question in every letter.',
          'Reread older letters before writing a new one.',
        ],
      },
      {
        type: 'p',
        text: 'Over time, those letters become a record of how you changed, written by the only person who was really there.',
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}