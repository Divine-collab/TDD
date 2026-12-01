import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../assets/error-messages";

describe("testing sayHello fn", () => {
  const sayHelloWithInvalidInput = (input: unknown) =>
    sayHello(input as string);

  it("should return 'Hello BOB' when 'sayHello(bob)' fn is called", () => {
    const result = sayHello("bob");
    expect(result).toBe("Hello BOB");
  });

  it("should return an error if called with a boolean value", () => {
    expect(() => sayHelloWithInvalidInput(true)).toThrow(
      "name needs to be type of a string",
    );
  });
  // array example
  // boolean example

  it.each([
    [12, "a number"],
    [true, "a boolean"],
    [null, "null was passed"],
    [{ name: "bob" }, "an object"],
    [["bob", "mary"], "an array"],
  ])("throws error when % is passed", (input: unknown, description: string) => {
    expect(() => sayHelloWithInvalidInput(input)).toThrow(
      ERROR_MESSAGES.stringError,
    );
  });
});
