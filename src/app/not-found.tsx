import { Stack, Text, Title } from "@mantine/core";

import { ButtonLink } from "@/components/ui/links";
import { routes } from "@/lib/routes";

export default function NotFound() {
  return (
    <Stack align="center" gap="md" py="xl">
      <Title order={1}>Not found</Title>
      <Text c="dimmed">This page or post does not exist.</Text>
      <ButtonLink href={routes.home()} variant="light">
        Go to posts
      </ButtonLink>
    </Stack>
  );
}
