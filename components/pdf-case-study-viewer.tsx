"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Download, Maximize, Minimize, Minus, Plus } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

export default function PDFViewer({ file, title }: { file: string; title: string }) {
  const viewer = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = useReducedMotion();
  const [position, setPosition] = useState({ page: 1, direction: 1 });
  const [count, setCount] = useState(0);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(element);
    function updateFullscreen() {
      setFullscreen(document.fullscreenElement === viewer.current);
    }
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => {
      observer.disconnect();
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, []);

  function move(direction: number) {
    setPosition((current) => {
      const page = current.page + direction;
      return page < 1 || page > count ? current : { page, direction };
    });
  }

  async function toggleFullscreen() {
    setFullscreenError(false);
    try {
      if (fullscreen) await document.exitFullscreen();
      else await viewer.current?.requestFullscreen();
    } catch {
      setFullscreenError(true);
    }
  }

  return (
    <div className="pdf-viewer card" ref={viewer} role="region" aria-label={title} tabIndex={0}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div ref={viewport} className="pdf-viewport" data-zoomed={zoom > 1}
        onTouchStart={(event) => {
          const point = event.touches[0];
          touch.current = { x: point.clientX, y: point.clientY };
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start || zoom > 1) return;
          const point = event.changedTouches[0];
          const x = point.clientX - start.x;
          if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(point.clientY - start.y)) move(x < 0 ? 1 : -1);
        }}>
        <Document file={file} onLoadSuccess={({ numPages }) => setCount(numPages)}
          loading={<p role="status">Loading case study…</p>}
          error={<p role="status">This document could not be displayed. Use the download link to open it separately.</p>}>
          <AnimatePresence mode="wait" initial={false} custom={position.direction}>
            {width > 0 && (
              <motion.div key={position.page} custom={position.direction}
                variants={{
                  enter: (direction: number) => ({ x: direction * 48, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (direction: number) => ({ x: direction * -48, opacity: 0 }),
                }}
                initial={reducedMotion ? false : "enter"} animate="center" exit={reducedMotion ? undefined : "exit"}
                transition={{ duration: reducedMotion ? 0 : 0.16 }}>
                <Page pageNumber={position.page} width={Math.min(width, 900) * zoom} renderAnnotationLayer={false} />
              </motion.div>
            )}
          </AnimatePresence>
        </Document>
      </div>
      <div className="pdf-controls">
        <div className="pdf-control-group">
          <button type="button" aria-label="Previous page" disabled={position.page <= 1} onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
          <span role="status">{count ? `${position.page} / ${count}` : "—"}</span>
          <button type="button" aria-label="Next page" disabled={position.page >= count} onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
        <div className="pdf-control-group">
          <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.25)}><Minus size={18} aria-hidden="true" /></button>
          <span role="status">{zoom * 100}%</span>
          <button type="button" aria-label="Zoom in" disabled={zoom >= 2} onClick={() => setZoom(zoom + 0.25)}><Plus size={18} aria-hidden="true" /></button>
          <button type="button" aria-label={fullscreen ? "Exit fullscreen" : "Read fullscreen"} onClick={toggleFullscreen}>
            {fullscreen ? <Minimize size={18} aria-hidden="true" /> : <Maximize size={18} aria-hidden="true" />}
          </button>
          <a href={file} download aria-label="Download PDF"><Download size={18} aria-hidden="true" /></a>
        </div>
      </div>
      {fullscreenError && <p role="status">Fullscreen is unavailable in this browser.</p>}
    </div>
  );
}
