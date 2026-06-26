"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import type { AdminVerification } from "@/features/admin/api/admin.api";
import {
  useAdminVerificationDetailQuery,
  useAdminVerificationsQuery,
  useReviewVerificationMutation,
} from "@/features/admin/hooks/use-admin";
import { cn } from "@/lib/utils/cn";
import {
  Briefcase,
  Check,
  ExternalLink,
  Film,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Play,
  User,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import styles from "./admin-verifications.module.scss";

function statusVariant(status: AdminVerification["status"]) {
  if (status === "approved") return "success" as const;
  if (status === "rejected") return "default" as const;
  if (status === "pending_review") return "warning" as const;
  return "default" as const;
}

function EditorAvatar({
  name,
  avatar,
}: {
  name: string;
  avatar?: string;
}) {
  if (avatar?.startsWith("http") || avatar?.startsWith("data:")) {
    return (
      <img src={avatar} alt="" className={styles.avatarImage} />
    );
  }
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return <span className={styles.avatarFallback}>{initials || "ED"}</span>;
}

function VerificationDetailPanel({
  id,
  onReviewed,
}: {
  id: string;
  onReviewed: () => void;
}) {
  const { data, isLoading, isError } = useAdminVerificationDetailQuery(id);
  const review = useReviewVerificationMutation();

  if (isLoading) {
    return (
      <Card glass className={styles.detailPanel}>
        <div className={styles.detailLoading}>
          <Loader2 className={styles.spinner} size={24} />
          <p>Loading submission…</p>
        </div>
      </Card>
    );
  }

  if (isError || !data) {
    return (
      <Card glass className={styles.detailPanel}>
        <p className={styles.detailError}>Could not load verification details.</p>
      </Card>
    );
  }

  const pending = data.status === "pending_review";

  const handleReview = async (decision: "approved" | "rejected") => {
    await review.mutateAsync({ id: data.id, decision });
    onReviewed();
  };

  return (
    <Card glass className={styles.detailPanel}>
      <div className={styles.detailHeader}>
        <div className={styles.detailIdentity}>
          <div className={styles.avatarRing}>
            <EditorAvatar name={data.editorName} avatar={data.avatar} />
          </div>
          <div>
            <h2 className={styles.detailName}>{data.editorName}</h2>
            <p className={styles.detailEmail}>
              <Mail size={14} />
              {data.email}
            </p>
            <p className={styles.detailMeta}>
              ID {data.editorPublicId} · Badge {data.badge}
            </p>
          </div>
        </div>
        <StatusBadge
          label={data.status.replace(/_/g, " ")}
          variant={statusVariant(data.status)}
        />
      </div>

      {data.bio && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Bio</h3>
          <p className={styles.bioText}>{data.bio}</p>
        </section>
      )}

      {data.basicDetails && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <User size={16} />
            Basic details
          </h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Full name</span>
              <span>{data.basicDetails.fullName}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>
                <Phone size={12} />
                Phone
              </span>
              <span>{data.basicDetails.phone}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>
                <MapPin size={12} />
                City
              </span>
              <span>{data.basicDetails.city}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>
                <Briefcase size={12} />
                Experience
              </span>
              <span>{data.basicDetails.experience}</span>
            </div>
          </div>
        </section>
      )}

      {data.niches.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Niches</h3>
          <div className={styles.tagRow}>
            {data.niches.map((niche) => (
              <span key={niche} className={styles.tag}>
                {niche}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>
          <Film size={16} />
          Portfolio ({data.portfolioLinks.length} links)
        </h3>
        {data.portfolioLinks.length === 0 ? (
          <p className={styles.emptyHint}>No portfolio links submitted.</p>
        ) : (
          <div className={styles.portfolioList}>
            {data.portfolioLinks.map((item, index) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.portfolioCard}
              >
                <span className={styles.portfolioIndex}>{index + 1}</span>
                <div className={styles.portfolioBody}>
                  <p className={styles.portfolioTitle}>{item.title}</p>
                  <p className={styles.portfolioUrl}>{item.url}</p>
                </div>
                <ExternalLink size={16} className={styles.portfolioIcon} />
              </a>
            ))}
          </div>
        )}
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>
          <Play size={16} />
          Skill test
        </h3>
        {data.skillTestLink ? (
          <a
            href={data.skillTestLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.skillTestLink}
          >
            <Play size={18} />
            <span>Open skill test video</span>
            <ExternalLink size={14} />
          </a>
        ) : (
          <p className={styles.emptyHint}>No skill test link provided.</p>
        )}
      </section>

      <div className={styles.timeline}>
        {data.submittedAt && (
          <p>
            Submitted{" "}
            <time dateTime={data.submittedAt}>
              {new Date(data.submittedAt).toLocaleString()}
            </time>
          </p>
        )}
        {data.reviewedAt && (
          <p>
            Reviewed{" "}
            <time dateTime={data.reviewedAt}>
              {new Date(data.reviewedAt).toLocaleString()}
            </time>
          </p>
        )}
      </div>

      {pending && (
        <div className={styles.reviewActions}>
          <Button
            variant="outline"
            disabled={review.isPending}
            onClick={() => handleReview("rejected")}
          >
            {review.isPending ? (
              <Loader2 size={16} className={styles.spinner} />
            ) : (
              <X size={16} />
            )}
            Reject
          </Button>
          <Button disabled={review.isPending} onClick={() => handleReview("approved")}>
            {review.isPending ? (
              <Loader2 size={16} className={styles.spinner} />
            ) : (
              <Check size={16} />
            )}
            Approve editor
          </Button>
        </div>
      )}
    </Card>
  );
}

export function AdminVerifications() {
  const [filter, setFilter] = useState<"all" | "pending_review">("pending_review");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data: list = [], isLoading, isError, refetch } = useAdminVerificationsQuery(
    filter
  );

  const selected = useMemo(
    () => list.find((v) => v.id === selectedId) ?? list[0] ?? null,
    [list, selectedId]
  );

  const activeId = selectedId ?? selected?.id ?? null;

  return (
    <div className={styles.page}>
      <div className={styles.filterRow}>
        {(["pending_review", "all"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f);
              setSelectedId(null);
            }}
            className={cn(
              styles.filterBtn,
              filter === f ? styles.filterBtnActive : styles.filterBtnInactive
            )}
          >
            {f === "pending_review" ? "Pending" : "All"}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className={styles.loading}>
          <Loader2 className={styles.spinner} size={28} />
          <p>Loading verifications…</p>
        </div>
      ) : isError ? (
        <Card glass className={styles.errorCard}>
          <p>Could not load verification queue. Check that the backend is running.</p>
        </Card>
      ) : list.length === 0 ? (
        <Card glass className={styles.emptyCard}>
          <ShieldIcon />
          <p className={styles.emptyTitle}>No verification requests</p>
          <p className={styles.emptyText}>
            {filter === "pending_review"
              ? "The queue is clear — no editors are waiting for review."
              : "No verification submissions yet."}
          </p>
        </Card>
      ) : (
        <div className={styles.layout}>
          <div className={styles.list}>
            {list.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedId(v.id)}
                className={cn(
                  styles.listItem,
                  activeId === v.id && styles.listItemActive
                )}
              >
                <div className={styles.listAvatar}>
                  <EditorAvatar name={v.editorName} avatar={v.avatar} />
                </div>
                <div className={styles.listBody}>
                  <p className={styles.editorName}>{v.editorName}</p>
                  <p className={styles.editorMeta}>
                    {v.niches.slice(0, 2).join(" · ") || "General"}
                  </p>
                  {v.submittedAt && (
                    <p className={styles.submittedAt}>
                      {new Date(v.submittedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <StatusBadge
                  label={v.status.replace(/_/g, " ")}
                  variant={statusVariant(v.status)}
                />
              </button>
            ))}
          </div>

          {activeId && (
            <VerificationDetailPanel
              id={activeId}
              onReviewed={() => {
                refetch();
                setSelectedId(null);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg
      className={styles.emptyIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
