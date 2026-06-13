"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/badge";
import { editorPayoutsApi } from "@/features/editor/api/editor-payouts.api";
import { useSubmitDeliveryMutation } from "@/features/deliveries/hooks/use-deliveries";
import { deliveriesQueryKeys } from "@/features/deliveries/constants/query-keys";
import { useProjectsQuery } from "@/features/projects/hooks/use-projects";
import { cn } from "@/lib/utils/cn";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  ClipboardPaste,
  Link2,
  Loader2,
  Package,
  Plus,
  Send,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import styles from "./deliveries-panel.module.scss";

function isValidUrl(value: string) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

function formatDate(iso?: string) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

type View = "table" | "form";

export function DeliveriesPanel() {
  const queryClient = useQueryClient();
  const { data: projects = [], isLoading: projectsLoading } = useProjectsQuery();
  const { data: deliveriesData, isLoading: deliveriesLoading } = useQuery({
    queryKey: ["editor", "deliveries"],
    queryFn: async () => {
      const data = await editorPayoutsApi.listDeliveries();
      return data.deliveries;
    },
  });
  const deliveries = deliveriesData ?? [];
  const isLoading = projectsLoading || deliveriesLoading;
  const deliverableProjects = useMemo(
    () => projects.filter((p) => p.status === "active" || p.status === "pending"),
    [projects]
  );

  const [view, setView] = useState<View>("table");
  const [selectedProject, setSelectedProject] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submitDelivery = useSubmitDeliveryMutation();

  const selected = deliverableProjects.find((p) => p.id === selectedProject);
  const urlValid = videoUrl.trim() && isValidUrl(videoUrl.trim());

  useEffect(() => {
    if (!selectedProject && deliverableProjects[0]) {
      setSelectedProject(deliverableProjects[0].id);
    }
  }, [deliverableProjects, selectedProject]);

  const handlePasteLink = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text?.trim()) setVideoUrl(text.trim());
    } catch {
      /* clipboard denied */
    }
  };

  const openForm = () => {
    setView("form");
    setVideoUrl("");
    setNotes("");
    setSubmitted(false);
  };

  const closeForm = () => {
    setView("table");
    setSubmitted(false);
  };

  const handleSubmitDelivery = () => {
    if (!selectedProject || !urlValid) return;

    submitDelivery.mutate(
      {
        projectId: selectedProject,
        videoUrl: videoUrl.trim(),
        notes: notes.trim() || undefined,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: deliveriesQueryKeys.all });
          queryClient.invalidateQueries({ queryKey: ["editor", "deliveries"] });
          queryClient.invalidateQueries({ queryKey: ["projects"] });
          setSubmitted(true);
          setTimeout(() => {
            closeForm();
          }, 1200);
        },
      }
    );
  };

  const tableRows = useMemo(() => {
    return [...deliveries]
      .sort(
        (a, b) =>
          new Date(b.deliveredAt ?? 0).getTime() -
          new Date(a.deliveredAt ?? 0).getTime()
      )
      .map((d) => {
        const project = projects.find((p) => p.id === d.projectId);
        return {
          delivery: d,
          project: project ?? {
            id: d.projectId,
            title: d.projectTitle,
            creatorName: "Creator",
            niche: "—",
            budget: 0,
          },
        };
      });
  }, [deliveries, projects]);

  return (
    <div className={styles.root}>
      <PageHeader
        title="Deliveries"
        description="Track submitted edit links and share new deliveries with creators."
        action={
          view === "table" ? (
            <Button className={styles.createBtn} onClick={openForm}>
              <Plus size={16} /> Create delivery
            </Button>
          ) : null
        }
      />

      <AnimatePresence mode="wait">
        {view === "table" ? (
          <motion.div
            key="table"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className={styles.tableSection}
          >
            <Card glass className={styles.tableCard}>
              {isLoading ? (
                <div className={styles.loading}>
                  <Loader2 size={18} className={styles.spinner} />
                  Loading deliveries…
                </div>
              ) : tableRows.length === 0 ? (
                <div className={styles.emptyTable}>
                  <Package size={32} className={styles.emptyIcon} />
                  <p className={styles.emptyTitle}>No deliveries yet</p>
                  <p className={styles.emptyHint}>
                    Submit a link to your finished edit when a project is ready for
                    creator review.
                  </p>
                  <Button className={styles.emptyCreateBtn} onClick={openForm}>
                    <Plus size={16} /> Create delivery
                  </Button>
                </div>
              ) : (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Project</th>
                        <th>Creator</th>
                        <th>Delivery link</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Submitted</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map(({ delivery, project }) => (
                        <tr key={delivery.id}>
                          <td data-label="Project">
                            <span className={styles.cellTitle}>
                              {project?.title ?? delivery.projectId}
                            </span>
                            {project && (
                              <span className={styles.cellMeta}>
                                {project.niche} · ₹{project.budget.toLocaleString("en-IN")}
                              </span>
                            )}
                          </td>
                          <td data-label="Creator">
                            {project?.creatorName ?? "—"}
                          </td>
                          <td data-label="Delivery link">
                            <a
                              href={delivery.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.linkCell}
                            >
                              <ExternalLink size={13} />
                              <span className={styles.linkText}>
                                {delivery.videoUrl.replace(/^https?:\/\//, "")}
                              </span>
                            </a>
                          </td>
                          <td data-label="Description">
                            <span className={styles.notesCell}>
                              {delivery.notes || "—"}
                            </span>
                          </td>
                          <td data-label="Status">
                            <StatusBadge
                              label={delivery.status}
                              variant={
                                delivery.status === "approved"
                                  ? "success"
                                  : delivery.status === "revision_requested"
                                    ? "warning"
                                    : "purple"
                              }
                            />
                          </td>
                          <td data-label="Submitted">
                            <span className={styles.dateCell}>
                              {formatDate(delivery.deliveredAt)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className={styles.formSection}
          >
            <Card glass className={styles.formCard}>
              <div className={styles.formTopBar}>
                <button
                  type="button"
                  onClick={closeForm}
                  className={styles.backBtn}
                  aria-label="Back to deliveries"
                >
                  <ArrowLeft size={18} />
                </button>
                <div>
                  <h2 className={styles.formTitle}>Create delivery</h2>
                  <p className={styles.formHint}>
                    Paste a shareable link — Google Drive, Dropbox, YouTube, or Vimeo.
                  </p>
                </div>
              </div>

              <div className={styles.formBody}>
                <div className={styles.formHeader}>
                  <div className={styles.formIcon}>
                    <Link2 size={20} />
                  </div>
                  <p className={styles.formSubhint}>
                    Paste your edit link and add a short description. No file uploads.
                  </p>
                </div>

                <div className={styles.linkField}>
                  <label htmlFor="delivery-link" className={styles.fieldLabel}>
                    Delivery link <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.linkInputRow}>
                    <input
                      id="delivery-link"
                      type="url"
                      inputMode="url"
                      autoComplete="url"
                      placeholder="Paste https://drive.google.com/... or YouTube link"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className={cn(
                        styles.linkInput,
                        videoUrl.trim() && !urlValid && styles.linkInputError
                      )}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className={styles.pasteBtn}
                      onClick={handlePasteLink}
                    >
                      <ClipboardPaste size={16} />
                      Paste
                    </Button>
                  </div>
                  {videoUrl.trim() && !urlValid && (
                    <p className={styles.fieldError}>
                      Enter a valid URL starting with https://
                    </p>
                  )}
                  <div className={styles.linkHints}>
                    <span>Google Drive</span>
                    <span>Dropbox</span>
                    <span>YouTube</span>
                    <span>Vimeo</span>
                  </div>
                </div>

                <div className={styles.descriptionField}>
                  <label htmlFor="delivery-description" className={styles.fieldLabel}>
                    Delivery description
                  </label>
                  <textarea
                    id="delivery-description"
                    placeholder="Describe what you delivered — revision notes, timestamps, music used, export settings, changes from brief…"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={styles.descriptionInput}
                    rows={5}
                  />
                  <p className={styles.fieldHint}>
                    Helps the creator review your work faster.
                  </p>
                </div>

                <div className={styles.projectField}>
                  <label htmlFor="delivery-project" className={styles.fieldLabel}>
                    Project <span className={styles.required}>*</span>
                  </label>
                  {isLoading ? (
                    <div className={styles.loadingInline}>
                      <Loader2 size={14} className={styles.spinner} />
                      Loading projects…
                    </div>
                  ) : deliverableProjects.length === 0 ? (
                    <div className={styles.noProjectsBox}>
                      <Package size={20} className={styles.emptyIcon} />
                      <p>No active projects to deliver.</p>
                      <p className={styles.emptyHint}>
                        Accept a project from the marketplace first, then return here.
                      </p>
                    </div>
                  ) : (
                    <select
                      id="delivery-project"
                      value={selectedProject}
                      onChange={(e) => setSelectedProject(e.target.value)}
                      className={styles.projectSelect}
                    >
                      {deliverableProjects.map((p) => (
                        <option key={p.id} value={p.id} className={styles.option}>
                          {p.title} — {p.creatorName} · ₹
                          {p.budget.toLocaleString("en-IN")}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {selected && (
                  <div className={styles.previewCard}>
                    <p className={styles.previewLabel}>Delivering to</p>
                    <p className={styles.previewTitle}>{selected.title}</p>
                    <p className={styles.previewMeta}>
                      {selected.creatorName} · Due {selected.deadline}
                    </p>
                  </div>
                )}

                <div className={styles.formActions}>
                  <Button variant="outline" onClick={closeForm}>
                    Cancel
                  </Button>
                  <Button
                    className={styles.submitBtn}
                    onClick={handleSubmitDelivery}
                    disabled={
                      !selectedProject ||
                      !urlValid ||
                      deliverableProjects.length === 0 ||
                      submitDelivery.isPending
                    }
                  >
                    {submitDelivery.isPending ? (
                      <Loader2 size={16} className={styles.spinner} />
                    ) : submitted ? (
                      <>
                        <CheckCircle2 size={16} /> Sent for review
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Submit delivery
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
