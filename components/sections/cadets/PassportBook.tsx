"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useState, type CSSProperties } from "react";
import { CrestMark } from "@/components/brand/CrestMark";
import { QrSeal } from "@/components/brand/QrSeal";
import { r } from "@/components/film/range";
import { asset } from "@/lib/content/asset";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import styles from "./PassportBook.module.css";

const SEALS = ["Squire", "Outrider", "Cavalier", "Sovereign"];

/**
 * The identity page as printed (KGN Xerox job sheet 02, page 1): blank fields for the cadet, filled in by hand at issue.
 * Act II directive (29 Nov 2026): the real print layout replaces the sample record.
 */
const ID_FIELDS: [string, string][] = [
  ["Grade & section", ""],
  ["Blood group", ""],
  ["Partner school", ""],
  ["Assigned stallion", ""],
  ["Microchip", ""],
  ["Date of issue", "___ / ___ / 2026"],
  ["Valid until", "___ / ___ / 2029"],
];

/**
 * The Sovereign Cadet Passport as a small 3D object (14 Nov 2026, owner's request: "a book model, animated in 3D").
 * CSS 3D only, no WebGL: a navy leather board with real thickness (spine, page block with a fore-edge, back board) whose cover is
 * hinged at the spine. Scroll tilts the closed book toward the reader, swings the cover open (its lining is the identity page) and
 * slides the open spread to the centre, then the brass seals are struck one by one on the right page. The cover follows the
 * owner's reference (navy leather, gold foil), with the academy's own crest in place of the reference's generic horse.
 * Act II directive (29 Nov 2026): the cover, the identity page and the seals page follow the print-production layout (KGN Xerox job
 * sheet 02): the bilingual motto on the cover; blank identity fields; rank seals, logged arena hours, the instructor's sign-off
 * stamp and the cadet verification QR. No sample record.
 * `open` renders the finished spread, still (reduced motion).
 */
export function PassportBook({ progress, open = false }: { progress: MotionValue<number>; open?: boolean }) {
  const cover = useTransform(progress, r(0.12, 0.52), open ? [-176, -176] : [0, -176]);
  const shift = useTransform(progress, r(0.12, 0.52), open ? ["50%", "50%"] : ["0%", "50%"]);
  const tiltX = useTransform(progress, r(0, 0.5), open ? [4, 4] : [24, 4]);
  const tiltY = useTransform(progress, r(0, 0.5), open ? [0, 0] : [-28, 0]);
  const lift = useTransform(progress, r(0, 0.2), open ? [0, 0] : [40, 0]);
  const shadow = useTransform(progress, r(0.12, 0.52), open ? [1, 1] : [0.5, 1]);
  const [stage, setStage] = useState(open ? 3 : 0);
  useMotionValueEvent(progress, "change", (v) => setStage(v < 0.58 ? 0 : v < 0.7 ? 1 : v < 0.82 ? 2 : 3));

  return (
    <div className={styles.stage}>
      <motion.div className={styles.book} style={{ rotateX: tiltX, rotateY: tiltY, y: lift, x: shift }}>
        <div aria-hidden className={styles.shadowPlane}>
          <motion.div className={styles.shadow} style={{ scaleX: shadow }} />
        </div>
        {/* back board, page block (fore-edge, head and tail), spine */}
        <div aria-hidden className={styles.back} />
        <div aria-hidden className={cn(styles.edge, styles.fore)} />
        <div aria-hidden className={cn(styles.edge, styles.head)} />
        <div aria-hidden className={cn(styles.edge, styles.tail)} />
        <div aria-hidden className={styles.spine} />

        {/* the first page under the cover: rank seals, logged hours, the instructor's sign-off and the verification QR */}
        <div className={cn("parchment", styles.page)}>
          <p className="label text-[#6b5130]" style={{ fontSize: "3.6cqw" }}>Rank seals</p>
          <ul className={styles.seals}>
            {SEALS.map((s, i) => (
              <li key={s}>
                <motion.span
                  className={cn(styles.seal, i < 3 ? styles.sealStruck : styles.sealEmpty)}
                  initial={false}
                  animate={{ scale: i < 3 ? (stage > i ? 1 : 1.35) : 1, opacity: i < 3 ? (stage > i ? 1 : 0) : 1 }}
                  transition={{ duration: 0.38, ease: ease.citadel }}
                >
                  {i < 3 && <CrestMark decorative className="h-[78%] w-[78%]" />}
                </motion.span>
                <span className="label" style={{ fontSize: "3cqw" }}>{s}</span>
              </li>
            ))}
          </ul>
          <div className={styles.pageFoot}>
            <div className={styles.footFields}>
              <p className={styles.fieldLabel}>Logged arena hours</p>
              <span aria-hidden className={styles.blank} />
              <p className={cn(styles.stampBox, styles.signOff)}>Instructor sign-off stamp</p>
            </div>
            <figure className={styles.qr}>
              <QrSeal code="BSAH-2026-HYD-042" label="Cadet verification QR" className="w-full text-[#3b2a12] [&_figcaption]:sr-only" />
              <figcaption className={styles.fieldLabel}>Cadet verification QR</figcaption>
            </figure>
          </div>
        </div>

        {/* the cover, hinged at the spine; its lining is the identity page */}
        <div className={styles.hinge}>
        <motion.div className={styles.cover} style={{ rotateY: cover }}>
          <div className={styles.front}>
            <span aria-hidden className={styles.border} />
            <p className={cn(styles.foil, styles.title)}>
              Sovereign Cadet
              <span>Passport</span>
            </p>
            <span
              aria-hidden
              className={styles.crest}
              style={{ "--crest": `url(${asset("/brand/bsah-stamp-mark.webp?v=2")})` } as CSSProperties}
            />
            {/* The bilingual motto as printed: bold Latin beside the English in italic. */}
            <p className={styles.motto}>
              <span className={cn(styles.foil, styles.mottoLatin)} lang="la">Dominus sui, dominus equi</span>
              <span aria-hidden className={styles.mottoBar} />
              <span className={styles.mottoEnglish}>Master of Oneself, Master of the Horse</span>
            </p>
            <span aria-hidden className={styles.rule}>
              <i />✦<i />
            </span>
            <p className={cn(styles.foil, styles.bsah)}>BSAH</p>
            <p className={cn(styles.foil, styles.record)}>Participant cadet record</p>
          </div>
          <div className={cn("parchment", styles.lining)}>
            <p className={styles.idTitle}>The Sovereign Cadet Passport</p>
            <p className={styles.idSub}>The Black Stallion Academy of Horsemanship</p>
            <div className={styles.idTop}>
              <p className={styles.photoBox}>Paste cadet photo here</p>
              <dl className={styles.fields}>
                <div><dt className={styles.fieldLabel}>Cadet ID no.</dt><dd className={styles.blank}>BSAH-2026-______</dd></div>
                <div><dt className={styles.fieldLabel}>Cadet full name</dt><dd className={styles.blank} /></div>
              </dl>
            </div>
            <dl className={cn(styles.fields, styles.fieldsWide)}>
              {ID_FIELDS.map(([label, value]) => (
                <div key={label}><dt className={styles.fieldLabel}>{label}</dt><dd className={styles.blank}>{value}</dd></div>
              ))}
            </dl>
            <p className={cn(styles.stampBox, styles.signatory)}>BSAH · Authorized signatory</p>
          </div>
        </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
