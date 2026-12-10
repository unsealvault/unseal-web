import type { Metadata } from 'next';
import ResetPassword from './_components/reset-password';

// The link carries a secret token — keep it out of search engines and out of the Referer header sent to other sites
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
