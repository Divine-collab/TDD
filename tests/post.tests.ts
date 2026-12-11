import {
	createPost,
	countPostsByAuthor,
	getPostbyAuthor,
	getCountbyAuthor,
	getPostsByAuthor
} from "../src/post";
import { describe, expect, it } from "vitest";

describe("posts", () => {
	it("creates a post for an author", () => {
		createPost("Alice");

		expect(getPostbyAuthor("Alice")).toContain("Hello world");
	});

	it("counts posts by author", () => {
		createPost("Bob");
		createPost("Bob");

		expect(getCountbyAuthor("Bob")).toBe(2);
	});

	it("returns null when author has no posts", () => {
		expect(getPostbyAuthor("Charlie")).toBeNull();
	});
});

describe("post matchers", () => {
	it("createPost includes its data, tags, and timestamp", () => {
		const post = createPost({
			title: "Learning Vitest",
			body: "Matchers in practice",
			authorId: 1,
			tags: ["testing", "vitest"]
		});

		expect(post).toMatchObject({
			title: "Learning Vitest",
			body: "Matchers in practice",
			authorId: 1
		});
		expect(post.createdAt).toBeDefined();
		expect(post.tags).toContain("vitest");
		expect(post.tags).toHaveLength(2);
	});

	it("createPost defaults tags to an empty array", () => {
		const post = createPost({
			title: "Learning Vitest",
			body: "Matchers in practice",
			authorId: 1
		});

		expect(post.tags).toHaveLength(0);
	});

	it("getPostsByAuthor returns matching posts", () => {
		const posts = [
			createPost({ title: "First", body: "Body", authorId: 1 }),
			createPost({ title: "Second", body: "Body", authorId: 2 }),
			createPost({ title: "Third", body: "Body", authorId: 1 })
		];
		const authorPosts = getPostsByAuthor(posts, 1);

		expect(authorPosts).toHaveLength(2);
		expect(authorPosts).toContainEqual(
			expect.objectContaining({ title: "First", authorId: 1 })
		);
	});

	it("countPostsByAuthor is greater than one for multiple posts", () => {
		const posts = [
			createPost({ title: "First", body: "Body", authorId: 1 }),
			createPost({ title: "Second", body: "Body", authorId: 1 }),
			createPost({ title: "Third", body: "Body", authorId: 2 })
		];

		expect(countPostsByAuthor(posts, 1)).toBeGreaterThan(1);
	});
});