"use client";

import { useMemo } from "react";
import { useAtomValue } from "jotai";
import { adminUserAtom } from "@/app/admin/_lib/atoms/admin-auth-atom";
import { hasModuleAccess } from "@/app/admin/_lib/permissions";

export interface ModulePermissions {
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

/** Resolves the signed-in admin's view/create/edit/delete access for a module. */
export function useModulePermissions(module: string): ModulePermissions {
  const adminUser = useAtomValue(adminUserAtom);
  const userPermissions = adminUser?.userPermissions;

  return useMemo(() => {
    const permissions = userPermissions ?? [];
    return {
      canView: hasModuleAccess(permissions, module, "view"),
      canCreate: hasModuleAccess(permissions, module, "create"),
      canEdit: hasModuleAccess(permissions, module, "edit"),
      canDelete: hasModuleAccess(permissions, module, "delete"),
    };
  }, [userPermissions, module]);
}
