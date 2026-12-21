import { Divider, Group, Stack, Text } from "@mantine/core";
import { Suspense } from "react";

import { ButtonLink } from "@/components/ui/links";
import { PostBodySkeleton } from "@/components/ui/Skeletons";
import { getPostOrNotFound } from "@/lib/post-page";
import { routes } from "@/lib/routes";
import { capitalize } from "@/lib/text";
import type { PostRouteParams } from "@/lib/types";

export default function PostPage({ params }: PageProps<"/posts/[id]">) {
  return (
    <Suspense fallback={<PostBodySkeleton />}>
      <PostBody params={params} />
    </Suspense>
  );
}

async function PostBody({ params }: { params: Promise<PostRouteParams> }) {
  const post = await getPostOrNotFound(params);

  return (
    <Stack gap="md">
      <Text size="lg" style={{ whiteSpace: "pre-line" }}>
        {capitalize(post.body)}
      </Text>
      <Divider my="sm" />
      <Group>
        <ButtonLink href={routes.comments(post.id)}>View comments</ButtonLink>
      </Group>
    </Stack>
  );
}
