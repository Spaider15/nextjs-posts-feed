import { Stack, Text, Title } from "@mantine/core";
import { Suspense } from "react";



import { PostsFeed } from "@/components/posts/PostsFeed";
import { PostsGridSkeleton } from "@/components/ui/Skeletons";
import { getPosts } from "@/lib/api";
import { POSTS_PAGE_SIZE } from "@/lib/constants";

export default function HomePage() {
  return (
    <Stack gap="xl">
      <div>
        <Title order={1}>Latest posts</Title>
        <Text c="dimmed">Data from JSONPlaceholder</Text>
      </div>
      <Suspense fallback={<PostsGridSkeleton />}>
        <Feed />
      </Suspense>
    </Stack>
  );
}

async function Feed() {
  const { posts, total } = await getPosts(0, POSTS_PAGE_SIZE);
  return <PostsFeed initialPosts={posts} total={total} />;
}