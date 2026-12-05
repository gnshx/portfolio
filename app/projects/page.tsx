import type { Metadata } from "next";
import { ArchiveSearch } from "./archive-search";

export const metadata: Metadata = { title: "Project archive", alternates: { canonical: "/projects" } };

export default function Page() {
  return <main id="main" className="shell inner"><header className="inner-heading"><p className="eyebrow">Portfolio</p><h1>Project archive</h1><p>Explore systems, applied AI, product work and experiments.</p></header><ArchiveSearch /></main>;
}
