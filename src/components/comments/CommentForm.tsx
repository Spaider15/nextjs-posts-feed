"use client";

import { Alert, Button, Card, Stack, Textarea, TextInput, Title } from "@mantine/core";
import { startTransition, useActionState, useRef, type FormEvent } from "react";

import { addComment } from "@/app/actions";
import { MESSAGES } from "@/lib/constants";
import type { Comment, CommentFormState } from "@/lib/types";
import { hasErrors } from "@/lib/validation";

type Props = {
  postId: number;
  onCreated: (comment: Comment) => void;
};

const initialState: CommentFormState = { status: "idle" };

export function CommentForm({ postId, onCreated }: Props) {
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, isPending] = useActionState(
    async (prev: CommentFormState, formData: FormData) => {
      const result = await addComment(String(postId), prev, formData);
      if (result.status === "success") {
        onCreated(result.comment);
        formRef.current?.reset();
      }
      return result;
    },
    initialState,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  const errors = state.status === "error" ? state.fieldErrors : {};

  return (
    <Card withBorder padding="lg">
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <Stack gap="md">
          <Title order={2} size="h4">
            Add a comment
          </Title>

          {state.status === "error" && !hasErrors(errors) && (
            <Alert color="red" variant="light">
              {state.message}
            </Alert>
          )}
          {state.status === "success" && (
            <Alert color="green" variant="light">
              {MESSAGES.commentAdded}
            </Alert>
          )}

          <TextInput
            name="name"
            label="Name"
            placeholder="Your name"
            required
            error={errors.name}
          />
          <TextInput
            name="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            required
            error={errors.email}
          />
          <Textarea
            name="body"
            label="Comment"
            placeholder="What do you think?"
            required
            autosize
            minRows={3}
            error={errors.body}
          />
          <Button type="submit" loading={isPending} style={{ alignSelf: "flex-start" }}>
            Send
          </Button>
        </Stack>
      </form>
    </Card>
  );
}
