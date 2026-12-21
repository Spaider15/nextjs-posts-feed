"use server";

import { createComment, getPosts } from "@/lib/api";
import { MESSAGES, POSTS_PAGE_SIZE } from "@/lib/constants";
import { parseId } from "@/lib/routes";
import type { CommentFormState, PostsPage } from "@/lib/types";
import { hasErrors, parseCommentForm, validateComment } from "@/lib/validation";

export async function loadPosts(start: number): Promise<PostsPage> {
  const offset = Number.isSafeInteger(start) && start >= 0 ? start : 0;
  return getPosts(offset, POSTS_PAGE_SIZE);
}

export async function addComment(
  postId: string,
  _prev: CommentFormState,
  formData: FormData,
): Promise<CommentFormState> {
  const values = parseCommentForm(formData);
  const fieldErrors = validateComment(values);
  const fail = (message: string): CommentFormState => ({
    status: "error",
    message,
    fieldErrors,
  });

  if (hasErrors(fieldErrors)) return fail(MESSAGES.validation.checkForm);

  const id = parseId(postId);

  if (id === null) return fail(MESSAGES.errors.unknownPost);

  try {
    const comment = await createComment(id, values);
    return { status: "success", comment };
  } catch {
    return fail(MESSAGES.errors.commentFailed);
  }
}
