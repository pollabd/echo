import { mutation, query } from "./_generated/server";

export const getMany = query({
  args: {},
  handler: async (ctx) => {
    const users = ctx.db.query("users").collect();
    return users;
  },
});

export const Add = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = ctx.db.insert("users", { name: "John Doe" });
    return userId;
  },
});
