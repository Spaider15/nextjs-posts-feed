import { Stack } from "@mantine/core";
import type { Metadata } from "next";
import { Suspense } from "react";

import { CommentsSection } from "@/components/comments/CommentsSection";
import { AnchorLink } from "@/components/ui/links";
import { CommentsSkeleton } from "@/components/ui/Skeletons";
import { getComments } from "@/lib/api";
import { getPostIdOrNotFound } from "@/lib/post-page";
import { routes } from "@/lib/routes";
import type { PostRouteParams } from "@/lib/types";

export const metadata: Metadata = { title: "Comments" };

export default function CommentsPage({ params }: PageProps<"/posts/[id]/comments">) {
  return (
    <Suspense fallback={<CommentsSkeleton />}>
      <Comments params={params} />
    </Suspense>
  );
}

async function Comments({ params }: { params: Promise<PostRouteParams> }) {
  const id = await getPostIdOrNotFound(params);
  const comments = await getComments(id);

  return (
    <Stack gap="lg">
      <AnchorLink href={routes.post(id)} size="sm">
        ← Back to post
      </AnchorLink>
      <CommentsSection postId={id} initialComments={comments} />
    </Stack>
  );
}
