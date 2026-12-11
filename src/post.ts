import { ERROR_MESSAGES } from "../assets/error-messages";

export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
};

const posts: Post[] = [];
const authors: string[] = [];

export function createPost(input: any): Post {
  if (input !== null && typeof input === "object") {
    const post: Post = {
      id: posts.length + 1,
      title: input.title,
      body: input.body,
      authorId: input.authorId,
      tags: [...(input.tags ?? [])],
      createdAt: new Date().toISOString()
    };

    posts.push(post);
    return post;
  }

  const post: Post = {
    id: posts.length + 1,
    title: "Hello world",
    body: "Hello world",
    authorId: authors.indexOf(input) === -1
      ? authors.push(input)
      : authors.indexOf(input) + 1,
    tags: [],
    createdAt: new Date().toISOString()
  };

  posts.push(post);
  return post;
}

export function getPostbyAuthor(input: any): string[] | null {
  const authorIndex = authors.indexOf(input);

  const result = posts
    .filter(post => post.authorId === authorIndex + 1)
    .map(post => post.title);

  return result.length === 0 ? null : result;
}

export function getCountbyAuthor(input: any): number {
  const authorIndex = authors.indexOf(input);

  return posts.filter(
    post => post.authorId === authorIndex + 1
  ).length;
}

export function BookbyAuthor(input: any): Post {
  return {} as Post;
}

export function getPostsByAuthor(posts: Post[], authorId: number): Post[] {
  return posts.filter(post => post.authorId === authorId);
}

export function countPostsByAuthor(posts: Post[], authorId: number): number {
  return posts.filter(post => post.authorId === authorId).length;
}