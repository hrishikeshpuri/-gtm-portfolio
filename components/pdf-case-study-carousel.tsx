"use client";

import dynamic from "next/dynamic";

const PDFViewer = dynamic(() => import("./pdf-case-study-viewer"), {
  ssr: false,
  loading: () => <p role="status">Loading document viewer…</p>,
});

export function PDFCaseStudyCarousel({ file, title }: { file: string; title: string }) {
  return <section className="project-prose"><h2>{title}</h2><PDFViewer key={file} file={file} title={title} /></section>;
}
