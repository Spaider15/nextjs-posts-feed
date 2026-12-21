"use client";

import { Stack, Text, Title } from "@mantine/core";
import { useCallback, useRef, useState } from "react";

import type { Comment, ListedComment } from "@/lib/types";

import { CommentCard } from "./CommentCard";
import { CommentForm } from "./CommentForm";

type Props = {
  postId: number;
  initialComments: Comment[];
};

export function CommentsSection({ postId, initialComments }: Props) {
  const [comments, setComments] = useState<ListedComment[]>(() =>
    initialComments.map((comment) => ({ key: String(comment.id), comment, isNew: false })),
  );
  const listEndRef = useRef<HTMLDivElement>(null);

  const handleCreated = useCallback((comment: Comment) => {
    setComments((current) => [...current, { key: crypto.randomUUID(), comment, isNew: true }]);
    requestAnimationFrame(() =>
      listEndRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }, []);

  return (
    <Stack gap="xl">
      <Stack gap="md">
        <Title order={2} size="h3">
          Comments ({comments.length})
        </Title>
        {comments.length === 0 && <Text c="dimmed">No comments yet. Be the first.</Text>}
        {comments.map(({ key, comment, isNew }) => (
          <CommentCard key={key} comment={comment} isNew={isNew} />
        ))}
        <div ref={listEndRef} />
      </Stack>

      <CommentForm postId={postId} onCreated={handleCreated} />
    </Stack>
  );
}
