"use client";

import { useEffect, useState } from "react";

export default function SalesStickyCTA({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = ["inicio", "muestra", "oferta", "contacto"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const blockedSections = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) blockedSections.add(entry.target);
          else blockedSections.delete(entry.target);
        }
        setVisible(blockedSections.size === 0);
      },
      { threshold: 0.12 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`sales-mobile-cta${visible ? " is-visible" : ""}`}>
      <a className="sales-button" href={href} target={href.startsWith("https://wa.me/") ? "_blank" : undefined} rel={href.startsWith("https://wa.me/") ? "noopener noreferrer" : undefined}>
        {label}<span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
