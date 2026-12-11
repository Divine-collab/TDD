import { ERROR_MESSAGES } from "../assets/error-messages";

type User = {
  name: string;
  age?: number;
  email: string;
  avatar?: string;
  id: number;
  address?: {
    city?: string | null;
    country?: string | null;
  };
  skills: string[];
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
let nextId = 1;

export function createUser(input: any): User {
  if (checkEmail(input.email)) {
    const createdUser = {
      avatar: input.avatar,
      email: input.email,
      name: input.name,
      id: nextId++,
       address: {
            city: input.address?.city ?? null,
            country: input.address?.country ?? null
        },
        skills: [...(input.skills ?? [])],
    };
    return createdUser;
  } else {
    throw new Error(ERROR_MESSAGES.emailError);
  }
};

export function formatUser(user: User): any {
    return { id: user.id, name: user.name, email: user.email };
}

export function addSkill(user: User, skill: string): User {
    return { ...user, skills: [...user.skills, skill] };
}

export function findUserByEmail(users: User[], email: string): User | null {
    return users.find(user => user.email === email) ?? null;
}

export function filterUsersByCountry(users: User[], country: string): User[] {
    return users.filter(user => user.address?.country === country);
}


