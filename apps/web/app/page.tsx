"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@workspace/backend/_generated/api";
import { Button } from "@workspace/ui/components/button";

export default function Page() {
  const users = useQuery(api.users.getMany);
  const addUser = useMutation(api.users.Add);
  return (
    <div className="flex items-center justify-center min-h-svh">
      <p className="text-2xl font-bold">apps/web</p>
      <Button onClick={() => addUser()}>Add</Button>
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </div>
  );
}
