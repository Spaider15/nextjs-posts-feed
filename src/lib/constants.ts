export const API_URL = process.env.JSONPLACEHOLDER_URL ?? "https://jsonplaceholder.typicode.com";

export const POSTS_PAGE_SIZE = 12;

export const PRERENDERED_POSTS_COUNT = POSTS_PAGE_SIZE;

export const SNIPPET_MAX_LENGTH = 90;

export const API_CACHE_LIFE = "hours";

export const CACHE_TAGS = {
  posts: "posts",
  post: (id: number) => `post-${id}`,
  comments: (postId: number) => `post-${postId}-comments`,
} as const;

export const COMMENT_RULES = {
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  bodyMinLength: 3,
} as const;

export const MESSAGES = {
  validation: {
    nameRequired: "Enter your name",
    emailInvalid: "Enter a valid email",
    bodyTooShort: `Comment must be at least ${COMMENT_RULES.bodyMinLength} characters`,
    checkForm: "Check the form",
  },
  errors: {
    unknownPost: "Unknown post",
    commentFailed: "Could not send the comment, try again",
    loadMoreFailed: "Could not load more posts. Try again.",
  },
  commentAdded: "Comment added",
} as const;
