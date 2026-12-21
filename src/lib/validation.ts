import { COMMENT_RULES, MESSAGES } from "./constants";
import type { CommentFieldErrors, NewComment } from "./types";

export function parseCommentForm(formData: FormData): NewComment {
  const field = (name: keyof NewComment) => String(formData.get(name) ?? "").trim();
  return { name: field("name"), email: field("email"), body: field("body") };
}

export function validateComment(values: NewComment): CommentFieldErrors {
  const errors: CommentFieldErrors = {};

  if (!values.name) errors.name = MESSAGES.validation.nameRequired;
  if (!COMMENT_RULES.emailPattern.test(values.email)) {
    errors.email = MESSAGES.validation.emailInvalid;
  }
  if (values.body.length < COMMENT_RULES.bodyMinLength) {
    errors.body = MESSAGES.validation.bodyTooShort;
  }

  return errors;
}

export function hasErrors(errors: CommentFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
