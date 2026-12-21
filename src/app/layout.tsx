import "@mantine/core/styles.css";
import "./globals.css";

import { ColorSchemeScript, Container, mantineHtmlProps, MantineProvider } from "@mantine/core";
import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { Header } from "@/components/layout/Header";
import { theme } from "@/theme";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Posts", template: "%s · Posts" },
  description: "Posts and comments from JSONPlaceholder, built with Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="auto">
          <Header />
          <Container size="md" py="xl" component="main">
            {children}
          </Container>
        </MantineProvider>
      </body>
    </html>
  );
}
