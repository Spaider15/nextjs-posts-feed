import { Badge, Card, Group, Text } from "@mantine/core";

import { capitalize } from "@/lib/text";
import type { Comment } from "@/lib/types";

type Props = {
  comment: Comment;
  isNew?: boolean;
};

export function CommentCard({ comment, isNew = false }: Props) {
  return (
    <Card withBorder padding="md" bg={isNew ? "var(--mantine-primary-color-light)" : undefined}>
      <Group justify="space-between" align="flex-start" wrap="nowrap" mb={4}>
        <Text fw={600}>{capitalize(comment.name)}</Text>
        {isNew && <Badge size="sm">New</Badge>}
      </Group>
      <Text size="xs" c="dimmed" mb="xs">
        {comment.email}
      </Text>
      <Text size="sm" style={{ whiteSpace: "pre-line" }}>
        {comment.body}
      </Text>
    </Card>
  );
}
