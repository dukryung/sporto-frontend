import type { User } from "@/types";

export const mockUser = {
  id: "user-01",
  username: "player01",
  email: "player01@example.com",
  balance: 427000,
} satisfies User;
