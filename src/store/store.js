import { create } from "zustand";

export const usersInSystem = create((set) => ({
  users: [
    {
      name: "ali",
      email: "ali@gmail.com",
      password: 123456,
    },
    {
      name: "ahmed",
      email: "ahmed@gmail.com",
      password: 123456,
    },
    {
      name: "asmaa",
      email: "asmaa@gmail.com",
      password: 123456,
    },
    {
      name: "aml",
      email: "aml@gmail.com",
      password: 123456,
    },
  ],
}));
