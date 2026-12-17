/**
 * One size for every section's main heading (home sections, inner-page
 * sections, the contact band and the footer statement), so no section
 * shouts louder than another. About 69px on a 1440px screen, 84px at most,
 * 36px on phones. Page heroes (h1) and per-item titles keep their own sizes.
 *
 * Plain module (no "use client"), so Server and Client Components can both
 * import it.
 */
export const sectionHeading =
  "text-[clamp(2.25rem,8.5vw,3.5rem)] md:text-[clamp(3rem,6.5vw,4.5rem)] lg:text-[clamp(3.75rem,4.8vw,5.25rem)]";
