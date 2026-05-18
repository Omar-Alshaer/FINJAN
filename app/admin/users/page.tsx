"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { getUsers } from "@/lib/repositories/userRepository";
import { User } from "@/types";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  useEffect(() => { getUsers().then(setUsers); }, []);
  return <AdminShell title="User management"><div className="luxury-card overflow-hidden rounded-lg"><table className="w-full text-left text-sm"><thead className="bg-finjan-cream/10 text-finjan-copper"><tr><th className="p-3">Name</th><th>Email</th><th>Role</th></tr></thead><tbody>{users.map((user) => <tr key={user.id} className="border-t border-finjan-copper/15 text-finjan-beige/82 transition hover:bg-finjan-cream/5"><td className="p-3 text-finjan-cream">{user.name}</td><td>{user.email}</td><td>{user.role}</td></tr>)}</tbody></table></div></AdminShell>;
}
