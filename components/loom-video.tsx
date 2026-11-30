"use client";

import { useState } from "react";
import { ProjectThumbnail } from "./project-thumbnail";

export function LoomVideo({ title, thumbnail, shareUrl, embedUrl }: {
  title: string;
  thumbnail?: string;
  shareUrl: string;
  embedUrl: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="project-demo" aria-label="Video demonstration">
      <div className="project-media">
        {loaded ? (
          <iframe src={embedUrl} title={`${title} demonstration`} loading="lazy" allow="fullscreen" allowFullScreen />
        ) : (
          <button type="button" className="loom-launch" aria-label={`Load ${title} video`} onClick={() => setLoaded(true)}>
            <ProjectThumbnail src={thumbnail} sizes="(max-width: 900px) 90vw, 840px" eager />
          </button>
        )}
      </div>
      <a className="project-cta" href={shareUrl} target="_blank" rel="noreferrer">Open original video on Loom</a>
    </section>
  );
}
