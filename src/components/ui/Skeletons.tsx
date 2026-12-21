import { Card, SimpleGrid, Skeleton, Stack } from "@mantine/core";

export function PostsGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} withBorder padding="lg">
          <Skeleton h={20} w={40} mb="sm" />
          <Skeleton h={16} mb={6} />
          <Skeleton h={16} w="70%" mb="sm" />
          <Skeleton h={12} mb={6} />
          <Skeleton h={12} w="80%" />
        </Card>
      ))}
    </SimpleGrid>
  );
}

export function PostHeaderSkeleton() {
  return (
    <Stack gap="sm">
      <Skeleton h={14} w={140} />
      <Skeleton h={32} w="80%" />
    </Stack>
  );
}

export function PostBodySkeleton() {
  return (
    <Stack gap="md">
      <Skeleton h={16} />
      <Skeleton h={16} />
      <Skeleton h={16} w="60%" />
    </Stack>
  );
}

export function CommentsSkeleton() {
  return (
    <Stack gap="md">
      {Array.from({ length: 5 }, (_, i) => (
        <Card key={i} withBorder padding="md">
          <Skeleton h={16} w="50%" mb={6} />
          <Skeleton h={12} w={160} mb="sm" />
          <Skeleton h={12} mb={6} />
          <Skeleton h={12} w="80%" />
        </Card>
      ))}
    </Stack>
  );
}
