"use client";

import { useEffect, useState } from "react";

const words = ["experiences.", "websites.", "possibilities.", "digital ideas."];

export default function HeroTitle() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (displayText.length < currentWord.length) {
            setDisplayText(currentWord.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setDeleting(true), 1400);
          }
        } else if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setDeleting(false);
          setWordIndex((previous) => (previous + 1) % words.length);
        }
      },
      deleting ? 45 : 90,
    );

    return () => clearTimeout(timeout);
  }, [displayText, deleting, wordIndex]);

  return (
    <h1 className="hero-title">
      We craft digital
      <br />
      <span className="typing-word">
        {displayText}
        <span className="typing-cursor" aria-hidden="true" />
      </span>
    </h1>
  );
}
