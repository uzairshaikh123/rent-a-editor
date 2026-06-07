import type { Project } from "@/types";
import { Calendar, IndianRupee, RotateCcw, Film, Link2 } from "lucide-react";
import styles from "./project-brief-details.module.scss";

function BriefRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  if (value == null || value === "") return null;
  return (
    <div>
      <dt className={styles.term}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  );
}

export function ProjectBriefDetails({ project }: { project: Project }) {
  const revisionsLabel =
    project.revisionsAllowed == null
      ? null
      : project.revisionsAllowed >= 99
        ? "Unlimited"
        : String(project.revisionsAllowed);

  return (
    <dl className={styles.list}>
      <BriefRow label="Editing style" value={project.editingStyle} />
      <BriefRow label="Platform" value={project.platform} />
      <div>
        <dt className={styles.term}>Deadline</dt>
        <dd className={styles.rowWithIcon}>
          <Calendar size={14} /> {project.deadline}
        </dd>
      </div>
      <div>
        <dt className={styles.term}>Budget</dt>
        <dd className={styles.budgetValue}>
          <IndianRupee size={14} /> {project.budget}
        </dd>
      </div>
      {project.videoCount != null && (
        <div>
          <dt className={styles.term}>Clips to deliver</dt>
          <dd className={styles.rowWithIcon}>
            <Film size={14} /> {project.videoCount} video{project.videoCount !== 1 ? "s" : ""}
          </dd>
        </div>
      )}
      {revisionsLabel && (
        <div>
          <dt className={styles.term}>Revisions included</dt>
          <dd className={styles.rowWithIcon}>
            <RotateCcw size={14} /> {revisionsLabel}
          </dd>
        </div>
      )}
      <BriefRow label="Aspect ratio" value={project.aspectRatio} />
      <BriefRow label="Target clip length" value={project.clipDuration} />
      <BriefRow label="Raw footage" value={project.rawFootageDuration} />
      <BriefRow label="Music" value={project.musicPreference} />
      <BriefRow label="Subtitles" value={project.subtitleStyle} />
      <BriefRow label="Color grade" value={project.colorGrade} />
      {project.hooksRequired != null && (
        <BriefRow
          label="Hook required"
          value={project.hooksRequired ? "Yes — first 2–3 sec" : "No"}
        />
      )}
      <BriefRow label="CTA" value={project.ctaText} />
      <BriefRow label="Brand guidelines" value={project.brandGuidelines} />
      {project.deliverables && project.deliverables.length > 0 && (
        <div className={styles.deliverablesSection}>
          <dt className={styles.term}>Deliverables</dt>
          <dd className={styles.deliverablesList}>
            {project.deliverables.map((d) => (
              <span
                key={d}
                className={styles.deliverableTag}
              >
                {d}
              </span>
            ))}
          </dd>
        </div>
      )}
      {project.footageLink && (
        <div className={styles.footageSection}>
          <dt className={styles.term}>Raw footage</dt>
          <dd className={styles.footageLink}>
            <Link2 size={14} className={styles.linkIcon} />
            <a href={project.footageLink} target="_blank" rel="noreferrer">
              {project.footageLink}
            </a>
          </dd>
        </div>
      )}
      {project.referenceLinks && (
        <div className={styles.referencesSection}>
          <dt className={styles.term}>References</dt>
          <dd className={styles.referencesText}>{project.referenceLinks}</dd>
        </div>
      )}
    </dl>
  );
}
