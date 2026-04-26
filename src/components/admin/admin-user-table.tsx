"use client";

import { toast } from "sonner";
import { ShieldCheck, ShieldOff, UserCheck, UserX } from "lucide-react";

import { Badge }   from "@/components/ui/badge";
import { Button }  from "@/components/ui/button";
import { Avatar }  from "@/components/shared/avatar";
import { api }     from "@/trpc/react";
import { formatRelativeDate } from "@/lib/utils";

export function AdminUserTable() {
  const utils  = api.useUtils();
  const { data: users = [] } = api.admin.listUsers.useQuery({ page: 1, limit: 50 });

  const toggleStatus = api.admin.toggleUserStatus.useMutation({
    onSuccess: async () => { await utils.admin.invalidate(); toast.success("User status updated"); },
    onError: (e) => toast.error(e.message),
  });

  const setRole = api.admin.setUserRole.useMutation({
    onSuccess: async () => { await utils.admin.invalidate(); toast.success("Role updated"); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <div className="border border-border">
      <div className="hidden grid-cols-[1fr_auto_auto_auto_auto] gap-4 border-b border-border bg-muted/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:grid">
        <span>User</span><span>Role</span><span>Status</span><span>Joined</span><span>Actions</span>
      </div>
      <div className="divide-y divide-border">
        {users.map((u) => (
          <div key={u.id} className="grid gap-3 px-4 py-3 sm:grid-cols-[1fr_auto_auto_auto_auto] sm:items-center">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar name={u.name} size="xs" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{u.name}</p>
                <p className="truncate text-xs text-muted-foreground">{u.email}</p>
              </div>
            </div>
            <Badge variant={u.role === "admin" ? "default" : "secondary"} className="hidden w-fit rounded-none text-xs sm:flex capitalize">{u.role}</Badge>
            <Badge variant={u.isActive ? "secondary" : "destructive"} className="hidden w-fit rounded-none text-xs sm:flex">{u.isActive ? "Active" : "Inactive"}</Badge>
            <span className="hidden text-xs text-muted-foreground sm:block whitespace-nowrap">{formatRelativeDate(u.createdAt)}</span>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost" size="icon"
                className="h-7 w-7 rounded-none"
                title={u.isActive ? "Deactivate" : "Activate"}
                onClick={() => toggleStatus.mutate({ userId: u.id, isActive: !u.isActive })}
              >
                {u.isActive ? <UserX className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
              </Button>
              <Button
                variant="ghost" size="icon"
                className="h-7 w-7 rounded-none"
                title={u.role === "admin" ? "Remove admin" : "Make admin"}
                onClick={() => setRole.mutate({ userId: u.id, role: u.role === "admin" ? "user" : "admin" })}
              >
                {u.role === "admin" ? <ShieldOff className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}