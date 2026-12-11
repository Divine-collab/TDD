import { describe, expect, it } from "vitest";
import {
    addSkill,
    createUser,
    filterUsersByCountry,
    findUserByEmail,
    formatUser
} from "../src/user";
import { ERROR_MESSAGES } from "../assets/error-messages";

describe("user functions", () => {
    it("should return a user with the right shape", () => {
        const newUser = createUser({name: "userOne", email: "userOne@email.com", avatar: "userOne.jpeg"});
        expect(newUser).toMatchObject({
            name: "userOne",
            email: "userOne@email.com",
            avatar: "userOne.jpeg"
        })
    })
    
    it("should throw an error if an email is invalid", () => {
        const newUser = {name: "userOne", email: undefined, avatar: "userOne.jpeg"};
        expect(() => createUser(newUser)).toThrow(
            ERROR_MESSAGES.emailError
        )
    })
})

describe("user matchers", () => {
    it("createUser returns the exact user shape and nested address", () => {
        const newUser = createUser({
            name: "Alice",
            email: "alice@email.com",
            address: { city: "Paris", country: "France" },
            skills: ["TypeScript"],
            avatar: "alice.jpeg"
        });

        expect(newUser).toEqual({
            id: expect.any(Number),
            name: "Alice",
            email: "alice@email.com",
            address: { city: "Paris", country: "France" },
            skills: ["TypeScript"],
            avatar: "alice.jpeg"
        });
        expect(newUser).toHaveProperty("address.city", "Paris");
    });

    it("createUser supplies defaults for optional fields", () => {
        const newUser = createUser({
            name: "Alice",
            email: "alice@email.com"
        });

        expect(newUser).toEqual({
            id: expect.any(Number),
            name: "Alice",
            email: "alice@email.com",
            address: { city: null, country: null },
            skills: [],
            avatar: undefined
        });
    });

    it("formatUser returns selected fields and omits address", () => {
        const user = createUser({
            name: "Alice",
            email: "alice@email.com",
            address: { city: "Paris", country: "France" }
        });
        const formattedUser = formatUser(user);

        expect(formattedUser).toMatchObject({
            id: expect.any(Number),
            name: "Alice",
            email: "alice@email.com"
        });
        expect(formattedUser.address).toBeUndefined();
    });

    it("addSkill returns a new user with the skill appended", () => {
        const user = createUser({
            name: "Alice",
            email: "alice@email.com",
            skills: ["JavaScript"]
        });
        const updatedUser = addSkill(user, "TypeScript");

        expect(updatedUser.skills).toContain("TypeScript");
        expect(updatedUser.skills).toHaveLength(2);
        expect(user.skills).toHaveLength(1);
    });

    it("findUserByEmail returns the matching user", () => {
        const users = [
            createUser({ name: "Alice", email: "alice@email.com" }),
            createUser({ name: "Bob", email: "bob@email.com" })
        ];

        expect(findUserByEmail(users, "bob@email.com")).toMatchObject({
            name: "Bob",
            email: "bob@email.com"
        });
    });

    it("findUserByEmail returns null when no user matches", () => {
        expect(findUserByEmail([], "missing@email.com")).toBeNull();
    });

    it("filterUsersByCountry selects users and deeply matches results", () => {
        const users = [
            createUser({
                name: "Alice",
                email: "alice@email.com",
                address: { country: "France" }
            }),
            createUser({
                name: "Bob",
                email: "bob@email.com",
                address: { country: "Canada" }
            }),
            createUser({
                name: "Charlie",
                email: "charlie@email.com",
                address: { country: "France" }
            })
        ];
        const frenchUsers = filterUsersByCountry(users, "France");

        expect(frenchUsers).toHaveLength(2);
        expect(frenchUsers).toContainEqual(
            expect.objectContaining({ name: "Alice" })
        );
    });
});