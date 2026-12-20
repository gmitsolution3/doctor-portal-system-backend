export type TAuthUser = {
  userId: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
};

declare global {
  namespace Express {
    interface Request {
      user?: TAuthUser;
    }
  }
}

export {};
