import { describe, expect, it } from "vitest";
import { createUser } from "../src/user";

describe("user functions", () => {
  it("should return a user with right shape", () => {
    const newUser = createUser({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "userOne",
      age: 20,
    });
    expect(newUser).toEqual({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });
  });
  it("should throw an error if email is undefined", () => {
    const newUser = () =>
      createUser({
        avatar: "somepic.jpeg",
        email: undefined,
        name: "userOne",
      });
    expect(() => createUser(newUser)).toThrow("email is not valid");
  });
});
