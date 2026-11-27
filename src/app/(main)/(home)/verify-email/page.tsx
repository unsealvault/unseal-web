import VerifyEmail from './_components/verify-email';

type PageProps = {
  searchParams: Promise<{
    token?: string | string[];
  }>;
};

const Page = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const token = typeof params.token === 'string' ? params.token : undefined;

  return <VerifyEmail token={token} />;
};

export default Page;
