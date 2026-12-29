"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import { section } from "./ui";

// Replace with your own details
const email = "mokshard2003@gmail.com";
const username = { linkedin: "randunimoksha", github: "randunimoksha" };

const icons = {
  email: (
    <path
      d="M3 6.5A1.5 1.5 0 0 1 4.500 5h15A1.500 1.500 0 0 1 21 6.500v11a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500v-11Zm.5.5 8.500 6 8.500-6"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
    />
  ),
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.830v1.540h.050c.53-1 1.840-2.060 3.780-2.060 4.050 0 4.800 2.660 4.800 6.130V21h-4v-5c0-1.190-.02-2.720-1.660-2.720-1.660 0-1.910 1.300-1.910 2.640V21h-4V9.750Z" />
  ),
  github: (
    <path d="M12 2a10 10 0 0 0-3.160 19.490c.5.09.68-.22.68-.48v-1.700c-2.780.6-3.370-1.340-3.370-1.340-.45-1.160-1.110-1.470-1.110-1.470-.91-.62.07-.61.07-.61 1 .07 1.530 1.030 1.530 1.030.89 1.530 2.340 1.090 2.910.83.09-.65.35-1.090.63-1.340-2.220-.25-4.550-1.110-4.550-4.940 0-1.090.39-1.980 1.030-2.680-.1-.25-.45-1.270.1-2.650 0 0 .84-.27 2.750 1.020a9.600 9.600 0 0 1 5 0c1.910-1.290 2.750-1.020 2.750-1.020.55 1.380.2 2.400.1 2.650.64.7 1.030 1.590 1.030 2.680 0 3.840-2.340 4.690-4.570 4.940.36.31.68.92.68 1.850V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  ),
};

const links = [
  { icon: "github", label: "GitHub", href: `https://github.com/${username.github}` },
  { icon: "linkedin", label: "LinkedIn", href: `https://linkedin.com/in/${username.linkedin}` },
  { icon: "email", label: "Email", href: `mailto:${email}` },
] as const;

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a995ff]";
const button = `rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-colors ${focus}`;
const external = { target: "_blank", rel: "noopener noreferrer" };

const ease = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, ease, delayChildren: 0.15, staggerChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const line: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.7, ease } },
};

const spring = { type: "spring", stiffness: 400, damping: 20 } as const;

export default function Contact() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className={section}>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto w-full max-w-5xl rounded-3xl border border-white/[0.08] bg-[#17152e] px-5 py-12 text-center sm:px-10 sm:py-14"
        >
          <motion.p variants={item} className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a995ff]">
            Let’s connect
          </motion.p>
          <motion.h2 variants={item} className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Get In Touch
          </motion.h2>
          <motion.p variants={item} className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300">
            Have a project, an opportunity or a question? I’d be glad to hear from you.
          </motion.p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <motion.div variants={item}>
              <motion.a
                href={`mailto:${email}`}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={spring}
                className={`${button} block bg-[#7655ff] hover:bg-[#8a6dff]`}
              >
                Send me an email
              </motion.a>
            </motion.div>
            <motion.div variants={item}>
              <motion.a
                href={`https://linkedin.com/in/${username.linkedin}`}
                {...external}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={spring}
                className={`${button} block bg-[#2a2845] hover:bg-[#37345a]`}
              >
                Connect on LinkedIn
              </motion.a>
            </motion.div>
          </div>

          <motion.div variants={line} className="mt-12 h-px origin-center bg-white/10" />

          <motion.p variants={item} className="mt-8 text-sm text-slate-400">
            Find me on social media
          </motion.p>
          <ul className="mt-5 flex flex-wrap justify-center gap-3">
            {links.map(({ icon, label, href }) => (
              <motion.li key={label} variants={item}>
                <motion.a
                  href={href}
                  {...(icon !== "email" && external)}
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={spring}
                  className={`inline-flex min-w-32 items-center justify-center gap-2.5 rounded-full border border-white/10 bg-[#222140] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#7655ff] hover:bg-[#2d2b52] ${focus}`}
                >
                  <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" fill="currentColor" aria-hidden="true">
                    {icons[icon]}
                  </svg>
                  {label}
                </motion.a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </section>
      <footer className="border-t border-white/10 bg-[#0b0b1f] px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Randuni Moksha. All rights reserved.
      </footer>
    </MotionConfig>
  );
}