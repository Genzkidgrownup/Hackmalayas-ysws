import type { ReactNode } from "react";

import styles from "./Steps.module.css";

type Step = {
  title: string;
  body: ReactNode;
  note: string;
};

const STEPS: Step[] = [
  {
    title: "rsvp & join the lodge",
    body: (
      <>
        Drop your{" "}
        <a href="https://rsvp.soon.it/hackmalayas" target="_blank" rel="noreferrer">
          RSVP here
        </a>{" "}
        and hop into{" "}
        <a
          href="https://hackclub.slack.com/app_redirect?channel=hackmalayas"
          target="_blank"
          rel="noreferrer"
        >
          #hackmalayas
        </a>{" "}
        on Hack Club Slack.
      </>
    ),
    note: "total beginners are welcome — we'll have project guides ready for you.",
  },
  {
    title: "build snow & nature themed projects",
    body: "Create software or gamedev projects inspired by snow, mountains, and nature.",
    note: "nature & snow themed projects earn extra currency per hour! (max 30% AI usage, zero AI slop.)",
  },
  {
    title: "track 45 hours on Hackatime",
    body: "Keep Hackatime running while you code so every session counts toward your ticket.",
    note: "45 approved hours covers accommodation, food, and merch at the in-person event.",
  },
  {
    title: "ship your project",
    body: "Submit with a public repo, working demo or build, screenshot, and Hackatime share link.",
    note: "real, original work only — AI-slop projects are rejected.",
  },
  {
    title: "pack for the Himalayas",
    body: "Claim your event ticket and spend extra currency in the shop on wardrobe grants, hardware grants, digital cameras, laptop grants, travel stipends, and custom Hackmalayas stickers.",
    note: "most likely happening in Nepal around May–June!",
  },
];

export function Steps() {
  return (
    <ol className={styles.list}>
      {STEPS.map((step, index) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.number} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h2 className={styles.title}>{step.title}</h2>
            <p className={styles.body}>{step.body}</p>
            <span className={styles.note}>{step.note}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
