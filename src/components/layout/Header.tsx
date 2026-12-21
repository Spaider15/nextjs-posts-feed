import { Container, Group } from "@mantine/core";

import { AnchorLink } from "@/components/ui/links";
import { routes } from "@/lib/routes";

import { ColorSchemeToggle } from "./ColorSchemeToggle";
import classes from "./Header.module.css";

export function Header() {
  return (
    <header className={classes.header}>
      <Container size="md" h="100%">
        <Group h="100%" justify="space-between">
          <AnchorLink href={routes.home()} fw={700} size="lg" underline="never">
            Posts
          </AnchorLink>
          <ColorSchemeToggle />
        </Group>
      </Container>
    </header>
  );
}
