export const routes = {
  home: () => "/",
  post: (id: number) => `/post-${id}`,
  comments: (id: number) => `/post-${id}-comments`,
};

export function parseId(value: string): number | null {
  if (!/^\d+$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}
