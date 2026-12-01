import { ERROR_MESSAGES } from "../assets/error-messages";

type User = {
  name: string;
  age?: number;
  email: string;
};

//export function createUser() {
//  return "some user ..."
//}

const checkEmail = (email: string) => {
  if (email === undefined || email === null || email === "") {
    return false;
  } else {
    return true;
  }
};

export function createUser(input: any): User {
  if (checkEmail(input.email)) {
    const createdUser = {
      avatar: input.avatar,
      email: input.email,
      name: input.name,
    };
    return createdUser;
  } else {
    throw new Error("email is not valid");
  }
}
