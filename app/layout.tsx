import './styles/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import WindowWidth from '@/components/WindowWidth';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Manish | Frontend Developer',
  description: 'Portfolio of Manish Anuragi - React/Next.js Developer',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Dark mode init script must be first */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch(e){}
})();
            `,
          }}
        />
      </head>
      <body className={`${inter.className} min-h-screen scroll-smooth bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300`}>
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-6">
          {children}
          <WindowWidth />
        </main>
      </body>
    </html>
  );
}
