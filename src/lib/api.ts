import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { API_CACHE_LIFE, API_URL, CACHE_TAGS, POSTS_PAGE_SIZE } from "./constants";
import type { Comment, NewComment, Post, PostsPage } from "./types";

class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`${API_URL}${path}`, init);

  if (!response.ok) {
    throw new ApiError(
      `JSONPlaceholder ${init?.method ?? "GET"} ${path} failed with ${response.status}`,
      response.status,
    );
  }

  return response;
}

export async function getPosts(start: number, limit: number = POSTS_PAGE_SIZE): Promise<PostsPage> {
  "use cache";
  cacheLife(API_CACHE_LIFE);
  cacheTag(CACHE_TAGS.posts);

  const response = await request(`/posts?_start=${start}&_limit=${limit}`);
  const posts: Post[] = await response.json();
  const total = Number(response.headers.get("x-total-count")) || posts.length;

  return { posts, total };
}

export async function getPost(id: number): Promise<Post | null> {
  "use cache";
  cacheLife(API_CACHE_LIFE);
  cacheTag(CACHE_TAGS.post(id));

  try {
    const response = await request(`/posts/${id}`);
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function getComments(postId: number): Promise<Comment[]> {
  "use cache";
  cacheLife(API_CACHE_LIFE);
  cacheTag(CACHE_TAGS.comments(postId));

  const response = await request(`/posts/${postId}/comments`);
  return response.json();
}

export async function createComment(postId: number, comment: NewComment): Promise<Comment> {
  const response = await request(`/posts/${postId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ ...comment, postId }),
  });

  return response.json();
}
