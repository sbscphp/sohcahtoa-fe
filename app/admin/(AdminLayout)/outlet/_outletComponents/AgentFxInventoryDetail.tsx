"use client";

import DisbursementTab from "./agentFxInventory/DisbursementTab";
import InventoryPositionTab from "./agentFxInventory/InventoryPositionTab";
import LodgmentTab from "./agentFxInventory/LodgmentTab";
import OverviewTab from "./agentFxInventory/OverviewTab";
import TransactionsTab from "./agentFxInventory/TransactionsTab";

type DetailTab = "overview" | "inventory-position" | "transactions" | "disbursement" | "lodgment";

export default function AgentFxInventoryDetail({
  agentId,
  tab,
}: {
  agentId: string;
  tab: DetailTab;
}) {
  switch (tab) {
    case "inventory-position":
      return <InventoryPositionTab agentId={agentId} />;
    case "transactions":
      return <TransactionsTab agentId={agentId} />;
    case "disbursement":
      return <DisbursementTab agentId={agentId} />;
    case "lodgment":
      return <LodgmentTab agentId={agentId} />;
    case "overview":
      return <OverviewTab agentId={agentId} />;
    default:
      return null;
  }
}
