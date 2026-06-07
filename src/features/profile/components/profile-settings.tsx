"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { useUpdateProfileMutation, useProfileQuery } from "@/features/profile/hooks/use-profile";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils/cn";
import type { UserRole } from "@/types";
import { Camera, Check, Copy, Loader2, User } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./profile-settings.module.scss";

const ROLE_LABELS: Record<UserRole, string> = {
  creator: "Creator",
  editor: "Editor",
  admin: "Admin",
};

interface ProfileSettingsProps {
  role: UserRole;
}

export function ProfileSettings({ role }: ProfileSettingsProps) {
  const { data: profile, isLoading, isError } = useProfileQuery();
  const updateMutation = useUpdateProfileMutation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [xUrl, setXUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setName(profile.name);
    setPhone(profile.phone ?? "");
    setPhotoUrl(profile.photoUrl ?? "");
    setLinkedinUrl(profile.linkedinUrl ?? "");
    setXUrl(profile.xUrl ?? "");
    setInstagramUrl(profile.instagramUrl ?? "");
  }, [profile]);

  const errorMessage =
    updateMutation.error instanceof ApiError
      ? updateMutation.error.message
      : updateMutation.error
        ? "Could not save profile. Please try again."
        : null;

  const handlePhotoFile = (file: File | null) => {
    if (!file) return;
    if (file.size > 500_000) {
      alert("Image must be under 500KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPhotoUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCopyUserId = async () => {
    if (!profile?.userId) return;
    await navigator.clipboard.writeText(profile.userId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    await updateMutation.mutateAsync({
      name: name.trim(),
      phone: phone.trim() || null,
      photoUrl: photoUrl.trim() || null,
      linkedinUrl: linkedinUrl.trim() || null,
      xUrl: xUrl.trim() || null,
      instagramUrl: instagramUrl.trim() || null,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 className={styles.loadingSpinner} />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <Card className={styles.errorCard}>
        Could not load your profile. Make sure the API is running.
      </Card>
    );
  }

  const displayPhoto = photoUrl || profile.avatar;

  return (
    <div className={styles.wrapper}>
      <PageHeader
        title="Profile"
        description={`Manage your ${ROLE_LABELS[role].toLowerCase()} account details.`}
      />

      <form onSubmit={handleSubmit} className={styles.form}>
        <Card className={styles.profileCard}>
          <div className={styles.profileHeader}>
            <div className={styles.avatarWrapper}>
              <div className={styles.avatar}>
                {displayPhoto && (displayPhoto.startsWith("data:") || displayPhoto.startsWith("http")) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={displayPhoto} alt="" className={styles.avatarImg} />
                ) : (
                  displayPhoto || <User size={36} className={styles.avatarFallback} />
                )}
              </div>
              <label className={styles.cameraLabel}>
                <Camera size={16} />
                <input
                  type="file"
                  accept="image/*"
                  className={styles.fileInput}
                  onChange={(e) => handlePhotoFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
            <div className={styles.profileInfo}>
              <p className={styles.profileName}>{profile.name}</p>
              <p className={styles.profileEmail}>{profile.email}</p>
              <span className={styles.roleBadge}>
                {ROLE_LABELS[role]}
              </span>
            </div>
          </div>

          <div className={styles.fields}>
            <div className={styles.userIdBox}>
              <p className={styles.userIdLabel}>
                User ID
              </p>
              <div className={styles.userIdRow}>
                <code className={styles.userIdCode}>
                  {profile.userId}
                </code>
                <button
                  type="button"
                  onClick={handleCopyUserId}
                  className={styles.copyBtn}
                  aria-label="Copy user ID"
                >
                  {copied ? <Check size={16} className={styles.copyIconSuccess} /> : <Copy size={16} />}
                </button>
              </div>
              <p className={styles.userIdHint}>
                Your unique alphanumeric ID. This cannot be changed.
              </p>
            </div>

            <Input
              id="username"
              label="Username"
              value={profile.username}
              readOnly
              disabled
              className={styles.readOnlyInput}
            />
            <p className={styles.fieldHint}>Username is set at signup and cannot be edited.</p>

            <Input
              id="name"
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
            />

            <Input
              id="phone"
              label="Mobile number"
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <Input
              id="photoUrl"
              label="Photo URL (optional)"
              placeholder="https://..."
              value={photoUrl.startsWith("data:") ? "" : photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
            />
            {photoUrl.startsWith("data:") && (
              <p className={styles.uploadHint}>Photo uploaded from device.</p>
            )}

            <Input
              id="email"
              label="Email"
              value={profile.email}
              readOnly
              disabled
              className={styles.readOnlyInput}
            />
          </div>
        </Card>

        <Card className={styles.socialCard}>
          <h2 className={styles.socialTitle}>Social profiles</h2>
          <p className={styles.socialDesc}>
            Add your public links so creators and editors can find you across platforms.
          </p>
          <div className={styles.socialFields}>
            <div className={styles.socialFieldWrapper}>
              <LinkedInIcon className={styles.socialIcon} />
              <Input
                id="linkedinUrl"
                label="LinkedIn"
                className={styles.socialInput}
                placeholder="https://linkedin.com/in/yourprofile"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
              />
            </div>
            <div className={styles.socialFieldWrapper}>
              <span className={styles.socialIconX}>
                𝕏
              </span>
              <Input
                id="xUrl"
                label="X (Twitter)"
                className={styles.socialInput}
                placeholder="https://x.com/yourhandle"
                value={xUrl}
                onChange={(e) => setXUrl(e.target.value)}
              />
            </div>
            <div className={styles.socialFieldWrapper}>
              <InstagramIcon className={styles.socialIcon} />
              <Input
                id="instagramUrl"
                label="Instagram"
                className={styles.socialInput}
                placeholder="https://instagram.com/yourhandle"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {errorMessage && (
          <p className={styles.error}>
            {errorMessage}
          </p>
        )}

        <div className={styles.actions}>
          <Button type="submit" disabled={updateMutation.isPending} className={styles.submitBtn}>
            {updateMutation.isPending ? (
              <>
                <Loader2 size={16} className={styles.submitSpinner} /> Saving…
              </>
            ) : (
              "Save changes"
            )}
          </Button>
          {saved && (
            <span className={styles.savedText}>
              <Check size={16} /> Saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width={20} height={20} x={2} y={2} rx={5} ry={5} />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1={17.5} x2={17.51} y1={6.5} y2={6.5} />
    </svg>
  );
}
