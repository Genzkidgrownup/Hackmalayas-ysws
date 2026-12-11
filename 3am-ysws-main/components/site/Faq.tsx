import type { ReactNode } from "react";

import { AccordionItem } from "@/components/ui/Accordion";

import styles from "./Faq.module.css";

type Entry = { question: string; answer: ReactNode };

const FAQ: Entry[] = [
  {
    question: "what is included in the event ticket?",
    answer:
      "45 approved hours of projects will get you everything you need during the in-person event itself: accommodation, merch, food, and more. This is separate from the travel stipends that you need to get to and from the event — those will be offered in the shop.",
  },
  {
    question: "how long will the in-person event be & what are the dates?",
    answer:
      "We will release exact dates and duration soon! Right now, it is most likely happening in Nepal around May–June.",
  },
  {
    question: "what are need-based stipends?",
    answer:
      "An extra pool of funds given to people having difficulty travelling. Not all of the flight is covered, so a certain amount will be granted to help make the trip possible.",
  },
  {
    question: "how much of my code can be AI-generated?",
    answer:
      "Generally, Hack Club programs limit AI usage to 30%, and the same rule applies to Hackmalayas.",
  },
  {
    question: "what projects qualify?",
    answer:
      "Software and gamedev projects! Any project with a nature or snow theme earns extra currency per hour compared to other projects. AI-slop projects are rejected.",
  },
  {
    question: "can I be a total beginner?",
    answer:
      "Yes, you can absolutely be a total beginner! We will have guides for projects to help you build and ship something you're proud of.",
  },
  {
    question: "what is in the shop (We Ship)?",
    answer:
      "Alongside your event ticket, you can earn wardrobe grants, grants to fund hardware projects, digital cameras, laptop grants, travel stipends, custom Hackmalayas stickers, and anything else you suggest!",
  },
  {
    question: "how do I record my hours?",
    answer: (
      <>
        We use{" "}
        <a href="https://hackatime.hackclub.com/" target="_blank" rel="noreferrer">
          Hackatime
        </a>{" "}
        to track time spent building. Follow the{" "}
        <a href="https://hackatime.hackclub.com/" target="_blank" rel="noreferrer">
          Hackatime setup guide
        </a>{" "}
        to install a WakaTime-compatible extension in your editor, then make sure your tracked
        time is attached to your real project name (not “Unknown”) and share the project link when
        submitting.
      </>
    ),
  },
  {
    question: "is this really free?",
    answer: (
      <>
        Yup, it&apos;s free to participate for teenagers aged 13–18. Hack Club is a 501(c)(3)
        nonprofit. Learn more at{" "}
        <a href="https://the.hackfoundation.org/" target="_blank" rel="noreferrer">
          the Hack Foundation
        </a>
        .
      </>
    ),
  },
];

export function Faq() {
  return (
    <div className={styles.list}>
      {FAQ.map((entry) => (
        <AccordionItem key={entry.question} question={entry.question}>
          {entry.answer}
        </AccordionItem>
      ))}
    </div>
  );
}
