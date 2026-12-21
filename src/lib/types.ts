export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

export type NewComment = Pick<Comment, "name" | "email" | "body">;

export type PostsPage = {
  posts: Post[];
  total: number;
};

export type CommentFieldErrors = Partial<Record<keyof NewComment, string>>;

export type CommentFormState =
  | { status: "idle" }
  | { status: "success"; comment: Comment }
  | {
      status: "error";
      message: string;
      fieldErrors: CommentFieldErrors;
    };

export type ListedComment = {
  key: string;
  comment: Comment;
  isNew: boolean;
};

export type PostRouteParams = { id: string };
