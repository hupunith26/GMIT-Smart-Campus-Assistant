// src/pages/_document.tsx
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                <meta charSet="utf-8" />
                <meta name="description" content="GMU Smart Campus Assistant — AI-powered campus companion for GM University (GMU), Davanagere." />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}