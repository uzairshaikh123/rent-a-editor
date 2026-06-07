import * as yup from "yup";

export const STEP_FIELDS = {
  1: ["title", "description", "budget", "deadline"],
  2: [
    "videoCount",
    "revisionsAllowed",
    "rawFootageDuration",
    "clipDuration",
    "aspectRatio",
    "deliverables",
  ],
  3: [
    "niche",
    "platform",
    "editingStyle",
    "musicPreference",
    "subtitleStyle",
    "colorGrade",
    "brandGuidelines",
    "hooksRequired",
    "ctaText",
  ],
  4: ["footageLink", "referenceLinks"],
} as const;

const optionalUrl = yup
  .string()
  .trim()
  .max(500, "Link must be at most 500 characters")
  .test("url", "Enter a valid URL", (value) => {
    if (!value) return true;
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  })
  .default("");

export const postProjectSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Project title is required")
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be at most 120 characters"),
  description: yup
    .string()
    .trim()
    .required("Creative brief is required")
    .min(30, "Brief must be at least 30 characters")
    .max(2000, "Brief must be at most 2000 characters"),
  budget: yup
    .number()
    .typeError("Budget must be a number")
    .required("Budget is required")
    .min(100, "Minimum budget is ₹100")
    .max(500000, "Maximum budget is ₹5,00,000"),
  deadline: yup
    .string()
    .default("")
    .test("future-date", "Deadline must be today or in the future", (value) => {
      if (!value) return true;
      const selected = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }),
  videoCount: yup
    .number()
    .typeError("Enter a valid number of videos")
    .required("Number of videos is required")
    .integer("Videos must be a whole number")
    .min(1, "At least 1 video is required")
    .max(100, "Maximum 100 videos per project"),
  revisionsAllowed: yup.number().required().min(1).max(99),
  rawFootageDuration: yup
    .string()
    .trim()
    .max(100, "Must be at most 100 characters")
    .default(""),
  clipDuration: yup.string().required("Select a clip length"),
  aspectRatio: yup.string().required("Select an aspect ratio"),
  deliverables: yup
    .array()
    .of(yup.string().required())
    .min(1, "Select at least one deliverable")
    .required(),
  niche: yup.string().required("Select a niche"),
  platform: yup.string().required("Select a platform"),
  editingStyle: yup.string().required("Select an editing style"),
  musicPreference: yup.string().required(),
  subtitleStyle: yup.string().required(),
  colorGrade: yup.string().required("Select a color grade"),
  brandGuidelines: yup
    .string()
    .trim()
    .max(1000, "Brand guidelines must be at most 1000 characters")
    .default(""),
  hooksRequired: yup.boolean().default(true),
  ctaText: yup
    .string()
    .trim()
    .max(120, "CTA must be at most 120 characters")
    .default(""),
  footageLink: optionalUrl,
  referenceLinks: yup
    .string()
    .trim()
    .max(2000, "Reference links must be at most 2000 characters")
    .default(""),
});

export type PostProjectFormValues = yup.InferType<typeof postProjectSchema>;
