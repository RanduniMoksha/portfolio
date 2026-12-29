"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  wordClassName?: string;
  highlight?: string; // one word to color
  highlightClassName?: string;
  delay?: number; // seconds before the first word
  stagger?: number; // seconds between words
};

export default function WordReveal({
  text,
  as: Tag = "p",
  className,
  wordClassName = "",
  highlight,
  highlightClassName = "",
  delay = 0,
  stagger = 0.08,
}: Props) {
  const reducedMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={`${text}-${i}`}>
            <motion.span
              className={`inline-block ${wordClassName} ${word === highlight ? highlightClassName : ""}`}
              initial={{ opacity: 0.05, filter: "blur(10px)", y: "0.35em" }}
              animate={{ opacity: 1, filter: "blur(0px)", y: "0em" }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: delay + i * stagger, ease: "easeOut" }
              }
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
