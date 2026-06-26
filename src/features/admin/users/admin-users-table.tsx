"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { StatusBadge } from "@/components/ui/badge";
import type { AdminUserRow, AdminUsersSort } from "@/features/admin/api/admin.api";
import {
  useAdminUsersQuery,
  useUpdateAdminUserStatusMutation,
} from "@/features/admin/hooks/use-admin";
import { VerifiedBadgeIcon } from "@/features/admin/users/verified-badge-icon";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Loader2,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import styles from "./admin-users.module.scss";

type SortOrder = "asc" | "desc";

function SortHeader({
  label,
  column,
  sort,
  order,
  onSort,
}: {
  label: string;
  column: AdminUsersSort;
  sort: AdminUsersSort;
  order: SortOrder;
  onSort: (col: AdminUsersSort) => void;
}) {
  const active = sort === column;
  return (
    <button type="button" className={styles.sortBtn} onClick={() => onSort(column)}>
      <span className={styles.sortLabel}>{label}</span>
      {active ? (
        order === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />
      ) : null}
    </button>
  );
}

interface AdminUsersTableProps {
  role: "creator" | "editor";
}

export function AdminUsersTable({ role }: AdminUsersTableProps) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "suspended">("all");
  const [sort, setSort] = useState<AdminUsersSort>("createdAt");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [pendingAction, setPendingAction] = useState<{
    user: AdminUserRow;
    nextStatus: "active" | "suspended";
  } | null>(null);

  const limit = 12;

  const queryParams = useMemo(
    () => ({
      role,
      page,
      limit,
      sort,
      order,
      search: search || undefined,
      status: statusFilter,
    }),
    [role, page, sort, order, search, statusFilter]
  );

  const { data, isLoading, isError } = useAdminUsersQuery(queryParams);
  const updateStatus = useUpdateAdminUserStatusMutation();

  const roleLabel = role === "creator" ? "creator" : "editor";
  const roleLabelPlural = role === "creator" ? "creators" : "editors";

  const handleSort = (column: AdminUsersSort) => {
    if (sort === column) {
      setOrder((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setSort(column);
      setOrder("asc");
    }
    setPage(1);
  };

  const confirmStatusChange = () => {
    if (!pendingAction) return;
    updateStatus.mutate(
      { id: pendingAction.user.id, status: pendingAction.nextStatus },
      { onSuccess: () => setPendingAction(null) }
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <form
          className={styles.searchForm}
          onSubmit={(e) => {
            e.preventDefault();
            setSearch(searchInput);
            setPage(1);
          }}
        >
          <Search size={15} className={styles.searchIcon} />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name, email, ID…"
            className={styles.searchInput}
          />
        </form>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as typeof statusFilter);
            setPage(1);
          }}
          className={styles.select}
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      {isLoading ? (
        <div className={styles.loading}>
          <Loader2 className={styles.spinner} size={22} />
          <p>Loading {roleLabelPlural}…</p>
        </div>
      ) : isError ? (
        <Card glass className={styles.emptyCard}>
          <p>Could not load {roleLabelPlural} from the API.</p>
        </Card>
      ) : !data?.items.length ? (
        <Card glass className={styles.emptyCard}>
          <p className={styles.emptyTitle}>No {roleLabelPlural} found</p>
          <p className={styles.emptyText}>
            {search ? "Try a different search term." : "No accounts match your filters yet."}
          </p>
        </Card>
      ) : (
        <>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.theadRow}>
                  <th className={styles.th}>
                    <SortHeader label="User" column="name" sort={sort} order={order} onSort={handleSort} />
                  </th>
                  <th className={styles.thEmail}>
                    <SortHeader label="Email" column="email" sort={sort} order={order} onSort={handleSort} />
                  </th>
                  <th className={styles.thStatus}>Status</th>
                  <th className={styles.thNum}>
                    <SortHeader
                      label="Proj."
                      column="projectsCount"
                      sort={sort}
                      order={order}
                      onSort={handleSort}
                    />
                  </th>
                  <th className={styles.thJoined}>
                    <SortHeader label="Joined" column="createdAt" sort={sort} order={order} onSort={handleSort} />
                  </th>
                  <th className={styles.thAction} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((u) => (
                  <tr key={u.id} className={styles.tbodyRow}>
                    <td className={styles.td}>
                      <div className={styles.userCell}>
                        <span className={styles.avatar}>{u.avatar}</span>
                        <div className={styles.userMeta}>
                          <div className={styles.userNameRow}>
                            <span className={styles.userName}>{u.name}</span>
                            {u.verified && <VerifiedBadgeIcon />}
                          </div>
                          <span className={styles.userId}>{u.publicId}</span>
                        </div>
                      </div>
                    </td>
                    <td className={styles.tdEmail} title={u.email}>
                      {u.email}
                    </td>
                    <td className={styles.td}>
                      <StatusBadge
                        label={u.status}
                        variant={u.status === "active" ? "success" : "warning"}
                      />
                    </td>
                    <td className={styles.tdNum}>{u.projectsCount ?? 0}</td>
                    <td className={styles.tdDate}>
                      {new Date(u.joinedAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "2-digit",
                      })}
                    </td>
                    <td className={styles.tdAction}>
                      <Button
                        variant="outline"
                        size="sm"
                        className={styles.actionBtn}
                        disabled={updateStatus.isPending}
                        onClick={() =>
                          setPendingAction({
                            user: u,
                            nextStatus: u.status === "active" ? "suspended" : "active",
                          })
                        }
                      >
                        {u.status === "active" ? "Suspend" : "Restore"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.pagination}>
            <p className={styles.pageInfo}>
              {data.total} {roleLabelPlural} · {data.page}/{data.totalPages}
            </p>
            <div className={styles.pageActions}>
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft size={14} /> Prev
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </>
      )}

      <ConfirmDialog
        open={!!pendingAction}
        title={
          pendingAction?.nextStatus === "suspended"
            ? `Suspend ${pendingAction.user.name}?`
            : `Reactivate ${pendingAction?.user.name ?? "user"}?`
        }
        description={
          pendingAction?.nextStatus === "suspended"
            ? "They will be blocked from signing in and using the platform until you restore the account."
            : "This account will regain full access to the platform."
        }
        confirmLabel={
          pendingAction?.nextStatus === "suspended" ? "Suspend account" : "Reactivate"
        }
        variant={pendingAction?.nextStatus === "suspended" ? "danger" : "default"}
        loading={updateStatus.isPending}
        onCancel={() => setPendingAction(null)}
        onConfirm={confirmStatusChange}
      />
    </div>
  );
}
