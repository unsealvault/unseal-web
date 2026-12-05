import type { Metadata } from 'next';
import ResetPassword from './_components/reset-password';

// লিংকে secret token থাকে — search engine-এ যাবে না, আর বাইরের সাইটে Referer হিসেবেও ফাঁস হবে না
export const metadata: Metadata = {
  title: 'Reset password',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

type PageProps = {
  searchParams: Promise<{
    token?: string | string[];
  }>;
};

const Page = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const token = typeof params.token === 'string' ? params.token : undefined;

  return <ResetPassword token={token} />;
};

export default Page;
