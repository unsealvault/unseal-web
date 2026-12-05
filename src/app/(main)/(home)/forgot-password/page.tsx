import type { Metadata } from 'next';
import ForgotPassword from './_components/forgot-password';

export const metadata: Metadata = {
  title: 'Forgot password',
  robots: { index: false },
};

const Page = () => <ForgotPassword />;

export default Page;
