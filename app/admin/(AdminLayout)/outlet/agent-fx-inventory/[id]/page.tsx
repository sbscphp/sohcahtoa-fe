"use client";

import { useCallback, useEffect, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import EmptySection from "@/app/admin/_components/EmptySection";
import { HeaderTabs } from "@/app/admin/_components/HeaderTabs";
import LoadingState from "@/app/admin/_components/LoadingState";
import { UnauthorizedView } from "@/app/admin/_components/UnauthorizedView";
import { useModulePermissions } from "@/app/admin/_hooks/useModulePermissions";
import { useSetHeaderContent } from "@/app/admin/_hooks/useSetHeaderContent";
import { FX_INVENTORY_MODULE } from "@/app/admin/_lib/permissions";
import { useAgentDetails } from "../../../agent/hooks/useAgentDetails";
import AgentFxInventoryDetail from "../../_outletComponents/AgentFxInventoryDetail";

const AGENT_MODULE = "AGENT";

// A tab is visible only when the user can view every module listed for it.
const DETAIL_TABS = [
  // The overview tab reads from the agent API, so it follows AGENT access.
  { value: "overview", label: "Overview", modules: [AGENT_MODULE] },
  { value: "inventory-position", label: "Inventory Position", modules: [FX_INVENTORY_MODULE] },
  // Transactions combine FX inventory data with the agent transactions API.
  { value: "transactions", label: "Transactions", modules: [FX_INVENTORY_MODULE, AGENT_MODULE] },
  { value: "disbursement", label: "Disbursement", modules: [FX_INVENTORY_MODULE] },
  { value: "lodgment", label: "Cash Lodgment", modules: [FX_INVENTORY_MODULE] },
] as const;

type DetailTabId = (typeof DETAIL_TABS)[number]["value"];

export default function AgentFxInventoryDetailPage() {
  const params = useParams<{ id: string }>();
  const agentId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const router = useRouter();
  const searchParams = useSearchParams();
  const { canView: canViewAgent } = useModulePermissions(AGENT_MODULE);
  const { canView: canViewFxInventory } = useModulePermissions(FX_INVENTORY_MODULE);
  const { agent, isLoading, isNotFound } = useAgentDetails(agentId, {
    enabled: canViewAgent,
  });

  const visibleTabs = useMemo(
    () =>
      DETAIL_TABS.filter((tab) =>
        (tab.modules as readonly string[]).every((module) =>
          module === AGENT_MODULE ? canViewAgent : canViewFxInventory
        )
      ).map(({ value, label }) => ({ value, label })),
    [canViewAgent, canViewFxInventory]
  );

  const tabParam = searchParams.get("tab");
  const activeTab = (visibleTabs.find((tab) => tab.value === tabParam)?.value ??
    visibleTabs[0]?.value) as DetailTabId | undefined;

  // Send a hidden ?tab= to the first tab the user is allowed to see.
  useEffect(() => {
    if (activeTab && tabParam && tabParam !== activeTab) {
      router.replace(`?tab=${activeTab}`);
    }
  }, [tabParam, activeTab, router]);

  const handleTabChange = useCallback(
    (value: string) => {
      if (value === activeTab) return;
      router.push(`?tab=${value}`);
    },
    [activeTab, router]
  );

  const headerContent = useMemo(
    () =>
      activeTab ? (
        <HeaderTabs value={activeTab} onChange={handleTabChange} tabs={visibleTabs} />
      ) : null,
    [activeTab, handleTabChange, visibleTabs]
  );

  useSetHeaderContent(headerContent);

  if (!activeTab) {
    return <UnauthorizedView />;
  }

  if (canViewAgent && isLoading) {
    return <LoadingState className="mt-5" />;
  }

  if (!agentId || (canViewAgent && (!agent || isNotFound))) {
    return (
      <EmptySection
        title="Agent Not Found"
        description="The requested agent could not be found or may have been removed."
      />
    );
  }

  return (
    <div className="mt-5">
      <AgentFxInventoryDetail agentId={agentId} tab={activeTab} />
    </div>
  );
}
