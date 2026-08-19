// src/pages/_app.tsx
import type { AppProps } from 'next/app';
import { Space_Grotesk, Inter } from 'next/font/google';
import '../styles/global.css';

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-space-grotesk',
    display: 'swap',
});

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <div className={`${spaceGrotesk.variable} ${inter.variable} font-sans min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-teal-500/30 selection:text-teal-200`}>
            <Component {...pageProps} />
        </div>
    );
}