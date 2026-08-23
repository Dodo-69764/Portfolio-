import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Danyal Memon | Machine Learning Engineer",
  description:
    "Machine Learning Engineer specializing in Computer Vision, Generative AI, RAG, and production ML systems.",
  openGraph: {
    title: "Danyal Memon | Machine Learning Engineer",
    description:
      "Computer Vision, Generative AI, RAG, and production machine learning systems.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
