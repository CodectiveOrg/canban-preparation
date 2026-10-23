export type User = {
  id: number;
  username: string;
  password: string;
  email: string | null;
  picture: string | null;
};

export type SafeUser = Omit<User, "password">;
