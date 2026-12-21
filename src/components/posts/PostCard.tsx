import { Badge, Group, Text, Title } from "@mantine/core";

import { CardLink } from "@/components/ui/links";
import { routes } from "@/lib/routes";
import { capitalize, snippet } from "@/lib/text";
import type { Post } from "@/lib/types";

import classes from "./PostCard.module.css";

export function PostCard({ post }: { post: Post }) {
  return (
    <CardLink href={routes.post(post.id)} withBorder padding="lg" className={classes.card}>
      <Group justify="space-between" mb="xs" wrap="nowrap">
        <Badge variant="light">#{post.id}</Badge>
        <Text size="xs" c="dimmed">
          User {post.userId}
        </Text>
      </Group>
      <Title order={3} size="h5" lineClamp={2} mb="xs">
        {capitalize(post.title)}
      </Title>
      <Text size="sm" c="dimmed">
        {snippet(post.body)}
      </Text>
    </CardLink>
  );
}
