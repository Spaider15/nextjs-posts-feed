import { Stack, Text, Title } from "@mantine/core";
import type { Metadata } from "next";
import { Suspense } from "react";

import { AnchorLink } from "@/components/ui/links";
import { PostHeaderSkeleton } from "@/components/ui/Skeletons";
import { getPostOrNotFound, getPostTitle, getPrerenderedPostParams } from "@/lib/post-page";
import { routes } from "@/lib/routes";
import { capitalize } from "@/lib/text";
import type { PostRouteParams } from "@/lib/types";

export const generateStaticParams = getPrerenderedPostParams;

export async function generateMetadata({ params }: LayoutProps<"/posts/[id]">): Promise<Metadata> {
  const title = await getPostTitle(params);
  if (!title) return { title: "Post not found" };
  return { title: { default: title, template: `%s · ${title}` } };
}

export default function PostLayout({ params, children }: LayoutProps<"/posts/[id]">) {
  return (
    <Stack gap="lg">
      <AnchorLink href={routes.home()} size="sm">
        ← All posts
      </AnchorLink>
      <Suspense fallback={<PostHeaderSkeleton />}>
        <PostHeader params={params} />
      </Suspense>
      {children}
    </Stack>
  );
}

async function PostHeader({ params }: { params: Promise<PostRouteParams> }) {
  const post = await getPostOrNotFound(params);

  return (
    <header>
      <Text size="sm" c="dimmed">
        Post #{post.id} · User {post.userId}
      </Text>
      <Title order={1}>{capitalize(post.title)}</Title>
    </header>
  );
}
