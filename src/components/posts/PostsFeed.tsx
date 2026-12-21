"use client";

import { Alert, Button, Center, SimpleGrid, Stack } from "@mantine/core";
import { useState, useTransition } from "react";

import { loadPosts } from "@/app/actions";
import { MESSAGES } from "@/lib/constants";
import type { Post } from "@/lib/types";

import { PostCard } from "./PostCard";

type Props = {
  initialPosts: Post[];
  total: number;
};

export function PostsFeed({ initialPosts, total }: Props) {
  const [posts, setPosts] = useState(initialPosts);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const hasMore = posts.length < total;

  function showMore() {
    setError(null);
    startTransition(async () => {
      try {
        const page = await loadPosts(posts.length);
        setPosts((current) => {
          const known = new Set(current.map((post) => post.id));
          return [...current, ...page.posts.filter((post) => !known.has(post.id))];
        });
      } catch {
        setError(MESSAGES.errors.loadMoreFailed);
      }
    });
  }

  return (
    <Stack gap="xl">
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </SimpleGrid>

      {error && (
        <Alert color="red" variant="light">
          {error}
        </Alert>
      )}

      {hasMore && (
        <Center>
          <Button size="md" variant="light" onClick={showMore} loading={isPending}>
            Show More
          </Button>
        </Center>
      )}
    </Stack>
  );
}
