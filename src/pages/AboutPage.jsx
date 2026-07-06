import PopImage from "../components/PopImage";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.08,
    filter: "blur(8px)",
  },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function AboutPage({ onNavigate }) {
  return (
    <main className="about-page">

      {/* Left Content */}
      <motion.section
        className="about-statement"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h1 variants={fadeUp}>
          Freelance photographer and videographer creating authentic moments
          through timeless visual storytelling.
        </motion.h1>

        <motion.div className="about-copy" variants={container}>
          <motion.p variants={fadeUp}>
            I specialize in capturing genuine emotions and transforming them
            into compelling visual stories. From portraits and intimate events
            to commercial campaigns and creative productions, every project is
            crafted with purpose and attention to detail.
          </motion.p>

          <motion.p variants={fadeUp}>
            My work combines photography, videography, professional photo
            retouching, and cinematic video editing to create polished visuals
            that are both meaningful and visually engaging.
          </motion.p>

          <motion.p variants={fadeUp}>
            Collaboration is at the heart of my creative process. I work closely
            with every client to understand their vision, ensuring every image
            reflects genuine emotion, personality, and timeless storytelling.
          </motion.p>

          <motion.p variants={fadeUp}>
            Through every project, my goal is to create visuals that inspire,
            connect, and leave a lasting impression long after the moment has
            passed.
          </motion.p>
        </motion.div>

        <motion.button
          variants={fadeUp}
          whileHover={{
            y: -3,
            transition: { duration: 0.2 },
          }}
          whileTap={{
            scale: 0.97,
          }}
          onClick={() => onNavigate("book")}
        >
          Book a Session
        </motion.button>
      </motion.section>

      {/* Portrait */}
      <motion.div
        variants={imageReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <PopImage
          src="/photos/aboutpage1.webp"
          alt="Portrait of the photographer"
          className="about-portrait"
        />
      </motion.div>

      {/* Bottom Section */}
      <motion.div
        className="about-mini"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={imageReveal}>
          <PopImage
            src="/photos/aboutpage2.webp"
            alt="Photography sample"
          />
        </motion.div>

        <motion.p variants={fadeUp}>
          Every session is approached with creativity, patience, and
          intentional direction—creating an environment where authentic
          expressions naturally unfold into timeless photographs.
        </motion.p>
      </motion.div>

    </main>
  );
}

export default AboutPage;