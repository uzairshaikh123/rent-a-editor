import * as yup from "yup";

export type AuthFieldErrors = {
  name?: string;
  email?: string;
  password?: string;
};

export const PASSWORD_HINT =
  "At least 8 characters, one uppercase letter, and one number.";

export const signupSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Enter a valid email address"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must include at least one uppercase letter")
    .matches(/\d/, "Password must include at least one number"),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Enter a valid email address"),
  password: yup.string().required("Password is required"),
});

function collectYupErrors(error: yup.ValidationError): AuthFieldErrors {
  const errors: AuthFieldErrors = {};
  for (const issue of error.inner.length > 0 ? error.inner : [error]) {
    const field = issue.path as keyof AuthFieldErrors | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

export function validateSignup(values: {
  name: string;
  email: string;
  password: string;
}): AuthFieldErrors {
  try {
    signupSchema.validateSync(values, { abortEarly: false });
    return {};
  } catch (error) {
    if (error instanceof yup.ValidationError) {
      return collectYupErrors(error);
    }
    return {};
  }
}

export function validateLogin(values: {
  email: string;
  password: string;
}): AuthFieldErrors {
  try {
    loginSchema.validateSync(values, { abortEarly: false });
    return {};
  } catch (error) {
    if (error instanceof yup.ValidationError) {
      return collectYupErrors(error);
    }
    return {};
  }
}

export function mapApiErrorToFields(message: string): AuthFieldErrors {
  const lower = message.toLowerCase();
  if (lower.includes("email")) {
    return { email: message };
  }
  if (lower.includes("password")) {
    return { password: message };
  }
  if (lower.includes("name")) {
    return { name: message };
  }
  return {};
}
