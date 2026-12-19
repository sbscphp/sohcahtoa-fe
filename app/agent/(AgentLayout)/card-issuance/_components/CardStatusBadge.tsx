"use client";

import { Badge } from "@mantine/core";
import type { CollectionStatus } from "../_lib/types";

const COLOR: Record<CollectionStatus, string> = {
  Pending: "orange",
  Collected: "green",
  Approved: "green",
};

export function CardStatusBadge({ status }: Readonly<{ status: CollectionStatus }>) {
  return (
    <Badge color={COLOR[status]} variant="light" size="sm">
      {status}
    </Badge>
  );
}
