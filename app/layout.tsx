import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  alternates: { canonical: "https://nds-ganesh.vercel.app/" },
  title: "NDS Ganesh | Systems & ML Engineering",
  description:
    "Nukala Devi Sai Ganesh, Computer Science at IIT Bhilai. Distributed storage, inference scheduling and applied AI projects with tests and benchmarks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
