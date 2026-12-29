import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { VIDEO_EDITING_CATEGORIES } from "../constants/videoEditingData";
import { fadeUp, stagger } from "./InView";

function VideoCard({ video, index }) {
  const frameRef = useRef(null);
  const shouldLoadPreview = useInView(frameRef, { once: true, margin: "200px" });
  const [previewState, setPreviewState] = useState("loading");
  const previewUrl = `https://drive.google.com/file/d/${video.driveFileId}/preview`;

  useEffect(() => {
    if (!shouldLoadPreview) return undefined;

    const timeout = window.setTimeout(() => {
      setPreviewState((state) => (state === "loading" ? "unavailable" : state));
    }, 15000);

    return () => window.clearTimeout(timeout);
  }, [shouldLoadPreview, video.driveFileId]);

  return (
    <motion.article
      className="video-card"
      variants={fadeUp}
      custom={index % 2}
      whileHover={{ scale: 1.015 }}
    >
      <div className="video-frame" ref={frameRef} data-source-aspect={video.sourceAspectRatio}>
        {shouldLoadPreview && (
          <iframe
            src={previewUrl}
            title={`${video.title} video preview`}
            loading="lazy"
            allowFullScreen
            onLoad={() => setPreviewState("ready")}
            onError={() => setPreviewState("unavailable")}
          />
        )}
        {previewState !== "ready" && (
          <div
            className={`video-frame-state${previewState === "unavailable" ? " is-unavailable" : ""}`}
            role="status"
          >
            <span>
              {!shouldLoadPreview
                ? "Preview loads on scroll"
                : previewState === "loading"
                  ? "Loading preview"
                  : "Preview unavailable"}
            </span>
            {previewState === "unavailable" && <span>Open in Drive to watch</span>}
          </div>
        )}
      </div>
      <h4 className="video-card-title">{video.title}</h4>
      <a
        className="video-card-open"
        href={video.driveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${video.title} in Google Drive`}
      />
    </motion.article>
  );
}

export default function VideoEditingSection() {
  return (
    <motion.section className="video-editing-section" variants={fadeUp} custom={1}>
      <div className="video-editing-heading">
        <motion.h3 className="sub-heading" variants={fadeUp}>
          My Video Editing Works
        </motion.h3>
        <motion.p variants={fadeUp}>
          A curated selection of edits across campaigns, campus, and cinema.
        </motion.p>
      </div>

      {VIDEO_EDITING_CATEGORIES.map((category) => (
        <section className="video-category" key={category.title}>
          <div className="video-category-heading">
            <h4>{category.title}</h4>
            <span>{String(category.videos.length).padStart(2, "0")}</span>
          </div>
          <motion.div className="video-gallery" variants={stagger}>
            {category.videos.map((video, index) => (
              <VideoCard key={video.driveFileId} video={video} index={index} />
            ))}
          </motion.div>
        </section>
      ))}
    </motion.section>
  );
}
