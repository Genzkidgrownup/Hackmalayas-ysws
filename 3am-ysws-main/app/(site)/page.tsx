import Image from "next/image";
import { eq, sql } from "drizzle-orm";

import { Faq } from "@/components/site/Faq";
import { Steps } from "@/components/site/Steps";
import { SubmissionCountdown } from "@/components/site/SubmissionCountdown";
import { Section } from "@/components/site/Section";
import { ButtonLink } from "@/components/ui/Button";
import { getDb } from "@/lib/db";
import { projects, users, yswsSubmissions } from "@/lib/db/schema";
import { getYswsConfig, submissionsAreOpen } from "@/lib/yswsConfig";

import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const stats = { makers: 0, projects: 0, approvedProjects: 0, hours: 0 };
  const config = await getYswsConfig();
  const submissionsOpen = submissionsAreOpen(config);

  if (process.env.DATABASE_URL) {
    try {
      const db = getDb();
      const [makerStats, projectStats, approvedStats] = await Promise.all([
        db.select({ count: sql<number>`count(*)` }).from(users),
        db.select({ count: sql<number>`count(*)` }).from(projects),
        db
          .select({
            count: sql<number>`count(*)`,
            minutes: sql<number>`coalesce(sum(coalesce(${yswsSubmissions.overrideMinutes}, ${projects.approvedMinutes})), 0)`,
          })
          .from(projects)
          .leftJoin(yswsSubmissions, eq(yswsSubmissions.projectId, projects.id))
          .where(sql`${projects.decision} = 'approved'`),
      ]);
      stats.makers = Number(makerStats[0]?.count ?? 0);
      stats.projects = Number(projectStats[0]?.count ?? 0);
      stats.approvedProjects = Number(approvedStats[0]?.count ?? 0);
      stats.hours = Math.floor(Number(approvedStats[0]?.minutes ?? 0) / 60);
    } catch {
      // Keep the public homepage available if the database is temporarily unavailable.
    }
  }

  return (
    <>
      <section className={styles.hero}>
        <span className={styles.eyebrow}>Hack Club YSWS · Nepal · May–June</span>
        <h1 className={styles.wordmark}>Hackmalayas</h1>
        <p className={styles.credit}>
          sip hot chocolate, code with a view of the Himalayas, and ship your way to Nepal
        </p>

        <div className={styles.heroArt}>
          <div className={styles.postcard}>
            <Image
              src="/assets/himalayas-hero.jpg"
              alt="Hand-drawn watercolor illustration of snow-capped Himalayan peaks with a steaming mug of hot chocolate"
              width={1400}
              height={788}
              className={styles.heroImg}
              priority
              unoptimized
            />
            <span className={styles.caption}>
              45 approved hours → ticket to Hack Club&apos;s first hackathon in the Himalayas
            </span>
          </div>
        </div>

        <p className={styles.lead}>
          Build snow &amp; nature themed software or gamedev projects for 45 hours, earn extra
          currency per hour, and unlock your ticket + gear in the shop.
        </p>

        <SubmissionCountdown
          deadline={config.submissionDeadline?.toISOString() ?? null}
          submissionsOpen={submissionsOpen}
        />

        <div className={styles.actions}>
          <a
            href="https://rsvp.soon.it/hackmalayas"
            target="_blank"
            rel="noreferrer"
            className={styles.rsvpBtn}
          >
            RSVP now ↗
          </a>
          {submissionsOpen ? (
            <ButtonLink href="/login" variant="ghost">
              start building
            </ButtonLink>
          ) : (
            <ButtonLink href="/#how-it-works" variant="ghost">
              how it works
            </ButtonLink>
          )}
        </div>

        <div className={styles.yswsGrid}>
          <div className={styles.yswsCard}>
            <span className={styles.cardTag}>You Ship</span>
            <h2>Snow &amp; nature software or gamedev</h2>
            <p>
              Any software or game dev project works — and snow/nature themes earn extra currency
              per hour. Total beginners welcome with guides!
            </p>
          </div>
          <div className={styles.yswsCard}>
            <span className={styles.cardTag}>We Ship</span>
            <h2>Himalayas ticket &amp; cozy shop grants</h2>
            <p>
              Event ticket (accommodation, food, merch), wardrobe grants, hardware project grants,
              digital cameras, laptop grants, travel stipends, and custom Hackmalayas stickers.
            </p>
          </div>
        </div>

        <div className={styles.stats} aria-label="Hackmalayas stats">
          <div className={styles.stat}>
            <strong>{stats.makers.toLocaleString()}</strong>
            <span>makers</span>
          </div>
          <div className={styles.stat}>
            <strong>{stats.projects.toLocaleString()}</strong>
            <span>projects</span>
          </div>
          <div className={styles.stat}>
            <strong>{stats.approvedProjects.toLocaleString()}</strong>
            <span>approved</span>
          </div>
          <div className={styles.stat}>
            <strong>{stats.hours.toLocaleString()}h</strong>
            <span>hours approved</span>
          </div>
        </div>

        <div className={styles.photos} aria-label="Himalayas inspiration">
          <figure className={styles.polaroidLeft}>
            <Image
              src="/assets/nepal-peaks.jpg"
              alt="Snow-capped Himalayan peaks in Nepal with colorful prayer flags"
              width={1200}
              height={900}
              unoptimized
            />
            <figcaption>crisp morning peaks in Nepal</figcaption>
          </figure>
          <figure className={styles.polaroidRight}>
            <Image
              src="/assets/mountain-lodge.jpg"
              alt="Wooden mountain lodge desk with a laptop and steaming hot chocolate overlooking snowy mountains"
              width={1200}
              height={900}
              unoptimized
            />
            <figcaption>hot chocolate &amp; shipping code by the window</figcaption>
          </figure>
        </div>

        <div className={styles.policyNotice} role="note">
          <span className={styles.policyTitle}>Max 30% AI usage · Zero AI slop</span>
          <span className={styles.policyText}>
            Following Hack Club guidelines, up to 30% of your code may be AI-generated. Low-effort
            or AI-slop projects will be rejected.
          </span>
        </div>

        <svg
          className={styles.ridge}
          viewBox="0 0 600 44"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 38 L78 18 L126 30 L195 9 L258 32 L322 14 L384 31 L452 7 L518 28 L596 36"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={styles.note}>hand-crafted with warm cocoa · Hack Club YSWS</span>
      </section>

      <Section id="how-it-works" label="how it works">
        <Steps />
      </Section>
      <Section id="faq" label="questions">
        <Faq />
      </Section>
    </>
  );
}
