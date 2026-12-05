import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Atlas of Minds Labs',
  description: 'Interactive science learning platform for the Atlas of Minds newsletter',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
