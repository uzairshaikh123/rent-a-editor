import * as yup from "yup";

const phoneRegex = /^[+]?[\d\s()-]{10,15}$/;

const driveOrVideoUrl = yup
  .string()
  .trim()
  .required("Link is required")
  .url("Enter a valid URL")
  .test(
    "is-portfolio-link",
    "Use a Google Drive, YouTube, Vimeo, or Instagram link",
    (value) => {
      if (!value) return false;
      const lower = value.toLowerCase();
      return (
        lower.includes("drive.google.com") ||
        lower.includes("docs.google.com") ||
        lower.includes("youtube.com") ||
        lower.includes("youtu.be") ||
        lower.includes("vimeo.com") ||
        lower.includes("instagram.com")
      );
    }
  );

export const REQUIRED_PORTFOLIO_COUNT = 3;

export const basicDetailsSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  phone: yup
    .string()
    .trim()
    .required("Phone number is required")
    .matches(phoneRegex, "Enter a valid phone number (10–15 digits)"),
  city: yup
    .string()
    .trim()
    .required("City is required")
    .min(2, "City must be at least 2 characters")
    .max(60, "City must be at most 60 characters"),
  experience: yup
    .string()
    .trim()
    .required("Years of experience is required")
    .matches(/^\d+(\.\d+)?$/, "Enter a valid number (e.g. 2 or 1.5)")
    .test("max-years", "Experience cannot exceed 50 years", (v) => {
      if (!v) return false;
      return parseFloat(v) <= 50;
    }),
});

export const nichesSchema = yup.object({
  niches: yup
    .array()
    .of(yup.string().required())
    .min(1, "Select at least one niche")
    .max(5, "Select at most 5 niches")
    .required(),
});

export const portfolioLinkSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Project title is required")
    .min(2, "Title must be at least 2 characters")
    .max(120, "Title must be at most 120 characters"),
  url: driveOrVideoUrl,
});

export const portfolioBatchSchema = yup.object({
  items: yup
    .array()
    .of(
      yup.object({
        id: yup
          .string()
          .optional()
          .transform((value) => (value ? value : undefined)),
        title: yup
          .string()
          .trim()
          .required("Project title is required")
          .min(2, "Title must be at least 2 characters")
          .max(120, "Title must be at most 120 characters"),
        url: driveOrVideoUrl,
      })
    )
    .length(
      REQUIRED_PORTFOLIO_COUNT,
      `Add exactly ${REQUIRED_PORTFOLIO_COUNT} portfolio links`
    )
    .required(),
});

export function createPortfolioBatchSchema(count: number) {
  return yup.object({
    items: yup
      .array()
      .of(
        yup.object({
          id: yup
            .string()
            .optional()
            .transform((value) => (value ? value : undefined)),
          title: yup
            .string()
            .trim()
            .required("Project title is required")
            .min(2, "Title must be at least 2 characters")
            .max(120, "Title must be at most 120 characters"),
          url: driveOrVideoUrl,
        })
      )
      .length(count, `Add exactly ${count} portfolio links`)
      .required(),
  });
}

export const skillTestSchema = yup.object({
  skillTestLink: yup
    .string()
    .trim()
    .required("Sample edit link is required")
    .url("Enter a valid URL")
    .test(
      "is-skill-test-link",
      "Use a Google Drive or YouTube unlisted link",
      (value) => {
        if (!value) return false;
        const lower = value.toLowerCase();
        return (
          lower.includes("drive.google.com") ||
          lower.includes("docs.google.com") ||
          lower.includes("youtube.com") ||
          lower.includes("youtu.be")
        );
      }
    ),
});

export type BasicDetailsFormValues = yup.InferType<typeof basicDetailsSchema>;
export type NichesFormValues = yup.InferType<typeof nichesSchema>;
export type PortfolioLinkFormValues = yup.InferType<typeof portfolioLinkSchema>;
export type PortfolioBatchFormValues = yup.InferType<typeof portfolioBatchSchema>;
export type SkillTestFormValues = yup.InferType<typeof skillTestSchema>;

export function requiredLabel(label: string): string {
  return `${label} *`;
}
