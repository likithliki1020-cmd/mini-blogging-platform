import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";

import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { Providers } from "@/components/layout/providers";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default  : APP_NAME,
    template : `%s — ${APP_NAME}`,
  },
  description : APP_DESCRIPTION,
  icons       : { icon: "/favicon.ico" },
  openGraph   : {
    type        : "website",
    siteName    : APP_NAME,
    description : APP_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)",  color: "#0a0908"  },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior="smooth" tells Next.js not to interfere with smooth scroll
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="grain antialiased">
        <Providers>
          {children}
          <Toaster
            position="bottom-right"
            theme="system"
            richColors
            toastOptions={{
              style: {
                fontFamily   : "var(--font-body)",
                background   : "hsl(var(--card))",
                color        : "hsl(var(--card-foreground))",
                border       : "1px solid hsl(var(--border))",
                borderRadius : "var(--radius)",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}