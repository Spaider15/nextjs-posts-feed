import "server-only";

import { notFound } from "next/navigation";

import { getPost, getPosts } from "./api";
import { PRERENDERED_POSTS_COUNT } from "./constants";
import { parseId } from "./routes";
import { capitalize } from "./text";
import type { Post, PostRouteParams } from "./types";

export async function getPrerenderedPostParams(): Promise<PostRouteParams[]> {
  const { posts } = await getPosts(0, PRERENDERED_POSTS_COUNT);
  return posts.map((post) => ({ id: String(post.id) }));
}

export async function getPostIdOrNotFound(params: Promise<PostRouteParams>): Promise<number> {
  const id = parseId((await params).id);
  if (id === null) notFound();
  return id;
}

export async function getPostOrNotFound(params: Promise<PostRouteParams>): Promise<Post> {
  const post = await getPost(await getPostIdOrNotFound(params));
  if (!post) notFound();

  return post;
}

export async function getPostTitle(params: Promise<PostRouteParams>): Promise<string | null> {
  const id = parseId((await params).id);
  const post = id === null ? null : await getPost(id);
  return post ? capitalize(post.title) : null;
}
