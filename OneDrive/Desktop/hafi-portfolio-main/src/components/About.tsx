import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div {...fadeUp}>
          <p className="font-mono text-sm text-primary mb-2">{"// About"}</p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 inline-block relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full cursor-default">
            Know Me Better
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-1 gap-6">
          {/* Bio card - full width */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="glass-hover rounded-lg p-8"
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm a passionate Full Stack Developer with expertise in the MERN stack and machine learning.
              I build elegant, scalable applications and love turning complex problems into simple, intuitive solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With a deep interest in modern web technologies and AI, I continuously explore new tools and frameworks
              to deliver cutting-edge solutions. When I'm not coding, you'll find me writing technical blogs or
              contributing to open-source projects.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
