import { motion } from "framer-motion";
import InView, { fadeUp, stagger } from "./InView";
import VideoEditingSection from "./VideoEditingSection";
import { GRAPHIC_ROW1, GRAPHIC_ROW2, UIUX_PROJECTS } from "../constants/data";

function GCard({ p, i }) {
  const card = (
    <motion.div className="gcard" variants={fadeUp} custom={i % 4} whileHover={{ scale: 1.02 }}>
      <div className="gcard-img-wrap">
        <img src={p.img} alt={p.title} className="gcard-img" />
      </div>
      <p className="gcard-title">{p.title}</p>
    </motion.div>
  );
  return p.link ? (
    <a 
      href={p.link} 
      target="_blank" 
      rel="noreferrer" 
      aria-label={`View ${p.title} project on external site`}
    >
      {card}
    </a>
  ) : card;
}

export default function Projects() {
  return (
    <InView id="projects" className="projects-section">
      <motion.div className="designs-head" variants={fadeUp}>
        <p className="designs-sub">Lets have a look at my</p>
        <h2 className="designs-title">Designs</h2>
      </motion.div>

      <motion.h3 className="sub-heading" variants={fadeUp}>Graphic Design Works</motion.h3>
      <motion.div className="grid-4" variants={stagger}>
        {GRAPHIC_ROW1.map((p, i) => <GCard key={p.title} p={p} i={i} />)}
      </motion.div>
      <motion.div className="grid-3" variants={stagger}>
        {GRAPHIC_ROW2.map((p, i) => <GCard key={p.title} p={p} i={i} />)}
      </motion.div>

      <motion.h3 className="sub-heading" variants={fadeUp} style={{ marginTop: 64 }}>UIUX Design Works</motion.h3>
      <div className="uiux-list">
        {UIUX_PROJECTS.map((p, i) => (
          <motion.div key={p.title} className="uiux-row" variants={fadeUp} custom={i}>
            <div className="uiux-left">
              <img src={p.img} alt={p.title} className="uiux-img" />
              <p className="uiux-img-title">{p.title}</p>
            </div>
            <div className="uiux-right">
              {p.link && (
                <motion.a 
                  href={p.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="view-btn" 
                  whileHover={{ scale: 1.04 }} 
                  whileTap={{ scale: 0.96 }}
                  aria-label={`View ${p.title} project details`}
                >
                  View Project
                </motion.a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <VideoEditingSection />
    </InView>
  );
}
