"use client";

import { useState } from "react";
import { Loader2, Search } from "lucide-react";
import { toast, confirmDialog } from "@/lib/toast";
import { useAdminUsers, useSetUserSuspended } from "@/hooks/use-user";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import { AdminNav } from "./_components/admin-nav";

const Admin = () => {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(null);

  const { users, isLoading, error } = useAdminUsers(search);
  const { setSuspended } = useSetUserSuspended();

  const handleToggle = async (id: string, email: string, suspend: boolean) => {
    const question = suspend
      ? `Suspend ${email}? They will be signed out immediately and cannot log in until restored.`
      : `Restore access for ${email}?`;
    if (
      !(await confirmDialog({
        title: suspend ? "Suspend user?" : "Restore user?",
        message: question,
        confirmText: suspend ? "Suspend" : "Restore",
        destructive: suspend,
      }))
    )
      return;

    setPendingId(id);
    try {
      await setSuspended(id, suspend);
      toast.success(suspend ? "User suspended." : "User restored.");
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not update this user."));
    } finally {
      setPendingId(null);
    }
  };

  return (
    <section className="space-y-6">
      <AdminNav />

      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-medium tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground">
          Suspending a user signs them out right away and blocks login until you restore them.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearch(input.trim());
        }}
        className="flex gap-2 max-w-md"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search by email or name"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-[#991b1b]"
          />
        </div>
        <button
          type="submit"
          className="h-10 px-4 rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs uppercase tracking-wider cursor-pointer"
        >
          Search
        </button>
      </form>

      {error && (
        <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="rounded-2xl border border-border/80 bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border/60">
              <th className="px-4 py-3 font-normal">User</th>
              <th className="px-4 py-3 font-normal">Role</th>
              <th className="px-4 py-3 font-normal">Status</th>
              <th className="px-4 py-3 font-normal">Joined</th>
              <th className="px-4 py-3 font-normal text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  <Loader2 className="inline size-4 animate-spin" />
                </td>
              </tr>
            )}

            {!isLoading && users.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No users found.
                </td>
              </tr>
            )}

            {users.map((u) => {
              const isSuspended = u.status === "Suspended";
              const isAdmin = u.role === "ADMIN";
              return (
                <tr key={u._id} className="border-b border-border/40 last:border-none">
                  <td className="px-4 py-3">
                    <div className="font-medium">{u.name || "—"}</div>
                    <div className="text-xs text-muted-foreground">
                      {u.email}
                      {!u.isEmailVerified && " · unverified"}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs">{u.role}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full border ${
                        isSuspended
                          ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                          : "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {isAdmin ? (
                      <span className="text-xs text-muted-foreground">—</span>
                    ) : (
                      <button
                        type="button"
                        disabled={pendingId === u._id}
                        onClick={() => handleToggle(u._id, u.email, !isSuspended)}
                        className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-muted/60 disabled:opacity-50 cursor-pointer"
                      >
                        {pendingId === u._id ? "..." : isSuspended ? "Restore" : "Suspend"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Admin;
