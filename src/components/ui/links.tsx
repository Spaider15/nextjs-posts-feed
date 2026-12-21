"use client";

import {
  Anchor,
  Button,
  Card,
  type AnchorProps,
  type ButtonProps,
  type CardProps,
} from "@mantine/core";
import Link from "next/link";
import type { ReactNode } from "react";

type LinkProps = { href: string; children: ReactNode };

export function AnchorLink({ href, children, ...props }: LinkProps & AnchorProps) {
  return (
    <Anchor component={Link} href={href} {...props}>
      {children}
    </Anchor>
  );
}

export function ButtonLink({ href, children, ...props }: LinkProps & ButtonProps) {
  return (
    <Button component={Link} href={href} {...props}>
      {children}
    </Button>
  );
}

export function CardLink({ href, children, ...props }: LinkProps & CardProps) {
  return (
    <Card component={Link} href={href} {...props}>
      {children}
    </Card>
  );
}
