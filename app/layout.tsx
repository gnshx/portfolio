import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
import { siteUrl } from "@/content/site";
const description = "Nukala Devi Sai Ganesh builds reliable backend systems and applied AI. Explore engineering case studies, research and competition work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "NDS Ganesh | Software Engineer", template: "%s | NDS Ganesh" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "NDS Ganesh | Software Engineer", description, type: "website", url: siteUrl, images: ["/projects/social.png"] },
  twitter: { card: "summary_large_image", title: "NDS Ganesh | Software Engineer", description, images: ["/projects/social.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header"><div className="shell nav-row">
          <Link className="brand" href="/"><span aria-hidden="true">G</span> NDS Ganesh</Link>
          <nav aria-label="Main navigation">
            <Link href="/#work">Work</Link><Link href="/research">Research</Link><Link href="/writing">Writing</Link><Link href="/#about">About</Link><Link className="nav-resume" href="/resume">Résumé ↗</Link>
          </nav>
        </div></header>
        {children}
        <footer className="site-footer shell"><span>Nukala Devi Sai Ganesh</span><Link href="/#contact">Contact ↗</Link></footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Person", name: "Nukala Devi Sai Ganesh", url: siteUrl,
          sameAs: ["https://github.com/gnshx", "https://www.linkedin.com/in/devi-sai-ganesh-nukala-186a45365/"],
          affiliation: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Bhilai" },
        }) }} />
      </body>
    </html>
  );
}
