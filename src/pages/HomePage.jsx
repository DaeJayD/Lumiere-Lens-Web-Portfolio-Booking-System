import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import PopImage from "../components/PopImage";

const galleryLayout = [
  { col: 3, row: 2 },
  { col: 3, row: 2 },
  { col: 3, row: 2 },
  { col: 3, row: 2 },

  { col: 3, row: 2 },
  { col: 2, row: 2 },
  { col: 3, row: 3 },
  { col: 2, row: 2 },
  { col: 2, row: 2 },

  { col: 2, row: 3 },
  { col: 2, row: 2 },
  { col: 2, row: 2 },
  { col: 2, row: 3 },

  { col: 3, row: 2 },
  { col: 3, row: 2 },
  { col: 2, row: 2 },
  { col: 2, row: 3 },
  { col: 3, row: 2 },
  { col: 2, row: 2 },
  { col: 3, row: 2 },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};
const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.7,
    y: 40,
  },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function HomePage({ projects, onNavigate }) {
  const { scrollY } = useScroll();

  const heroScale = useTransform(scrollY, [0, 600], [1, 1.12]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);
  const textY = useTransform(scrollY, [0, 600], [0, -120]);

  const [randomProjects, setRandomProjects] = useState([]);

const getRandomProjects = () => {
  const shuffled = [...projects];

  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, 6);
};

useEffect(() => {
  setRandomProjects(getRandomProjects());

  const interval = setInterval(() => {
    setRandomProjects(getRandomProjects());
  }, 20000); // Change every 20 seconds

  return () => clearInterval(interval);
}, [projects]);


  return (
    <main className="home-page">
      {/* Hero */}
      <section className="homepage-hero">
        <motion.div
          className="hero-image-wrapper"
          style={{
            scale: heroScale,
            opacity: heroOpacity,
          }}
        >
          <PopImage
            src="/photos/homepage.webp"
            className="hero-image"
            alt="Black and white editorial hero"
          />
        </motion.div>

        <motion.div className="hero-content">
          <motion.div
            className="hero-bar"
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.strong
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.3,
                duration: 1,
              }}
            >
              LUMIÈRE <span className="lens">Lens</span>
            </motion.strong>

            <motion.p
              className="author"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.6,
                duration: 0.8,
              }}
            >
              By Emmanuel
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* Moving Background */}
      <section className="moving-section">
        <div className="moving-bg">
          <motion.div
            className="images"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 25,
              ease: "linear",
            }}
          >
            {[...randomProjects, ...randomProjects].map((project, i) => (
  <motion.img
    key={`${project.slug}-${project.images[0]}-${i}`}
    src={project.images[0]}
    alt={`Scrolling background photo ${i + 1}`}
    loading="lazy"
    decoding="async"
    draggable={false}
    initial={{
      filter: "grayscale(100%)",
    }}
    whileHover={{
  scale: 1.05,
  y: -4,
}}
    transition={{
      duration: 0.35,
      ease: "easeOut",
    }}
  />
))}
          </motion.div>

          <div className="overlay" />

          <motion.div
            className="slogan-big"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <strong className="slogan-text">
              Photography by Lumière
              <motion.img
                src="/photos/lumi.png"
                className="logo-inline"
                alt="Lumière logo"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut",
                }}
              />
            </strong>
          </motion.div>

          <motion.div
            className="slogan-small"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.3,
              duration: 0.9,
            }}
          >
            Real moments. Timeless memories.
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <motion.section
        className="combined-works"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {projects
          .flatMap((project) => project.images.slice(0, 2))
          .map((image, index) => {
            const tile = galleryLayout[index % galleryLayout.length];
            return (
              <motion.div
                key={image + index}
                variants={imageVariants}
                whileHover={{ scale: 1.04 }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 20,
                }}
                style={{
                  gridColumn: `span ${tile.col}`,
                  gridRow: `span ${tile.row}`,
                }}
              >
                <PopImage
                  src={image}
                  alt={`Portfolio ${index + 1}`}
                  className="mosaic-image"
                  asButton
                  onClick={() => onNavigate("works")}
                />
              </motion.div>
            );
          })}
      </motion.section>
    </main>
  );
}

export default HomePage;
