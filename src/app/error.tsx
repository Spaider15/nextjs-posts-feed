"use client";

import { Button, Stack, Text, Title } from "@mantine/core";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <Stack align="center" gap="md" py="xl">
      <Title order={1}>Something went wrong</Title>
      <Text c="dimmed">Could not load data from JSONPlaceholder.</Text>
      <Button onClick={retry} variant="light">
        Try again
      </Button>
    </Stack>
  );
}
