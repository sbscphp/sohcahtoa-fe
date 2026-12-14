/**
 * Admin API Functions
 */

import { apiClient, type ApiDownloadResponse, type ApiResponse } from "@/app/_lib/api/client";
import { API_ENDPOINTS } from "@/app/_lib/api/endpoints";
import type { AdminUser } from "@/app/admin/_lib/atoms/admin-auth-atom";
import type { AdminDashboardData } from "@/app/admin/_types/dashboard";

// ==================== Response Data Types ====================

interface LoginResponseData {
  message: string;
}

interface ValidateOtpResponseData {
  resetToken: string;
}

interface VerifyOldPasswordResponseData {
  changeToken: string;
  message: string;
}

export interface CreateAdminUserPayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  altPhoneNumber: string | null;
  position: string | null;
  branch: string;
  department: string;
  role: string;
}

export type UpdateAdminUserPayload = CreateAdminUserPayload;

export type LookupQuery = "role" | "department" | "branch";

export interface AdminProfileData {
  id: string;
  sequenceId: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  altPhoneNumber: string | null;
  position: string | null;
  branch: string;
  lastActive: string;
  roleName: string;
  departmentName: string;
  roleId: string;
  departmentId: string;
  permissions: unknown;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  rolePermissions: Record<string, unknown>;
}

export interface CreateDepartmentPayload {
  name: string;
  departmentEmail: string | null;
  description: string | null;
  branch: string;
  isDefault: boolean;
}

export interface UpdateDepartmentStatusPayload {
  isActive: boolean;
}

export interface UpdateRoleStatusPayload {
  isActive: boolean;
}

export interface ManagementModulesResponseData {
  modules: string[];
}

export interface CreateAgentPayload {
  name: string;
  email: string;
  phoneNumber: string;
  branch: string;
  attachment?: File;
}

export interface AgentDetailsResponseData {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  status: string;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
  branch?: {
    id: string;
    name: string;
    state?: string;
    address?: string;
    email?: string;
    phoneNumber?: string;
    branchManager?: string;
  } | null;
  attachments?: Array<{
    id: string;
    fileUrl: string;
    fileName: string;
    fileSize: number;
    mimeType?: string;
    createdAt?: string;
  }>;
  totalTransactions?: number;
  totalTransactionsVolume?: number;
}

export interface AgentAllData {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  isApproved: boolean;
  branchId: string;
  branchName: string;
}

export interface UpdateAgentStatusPayload {
  isActive: boolean;
}

export interface UpdateCustomerStatusPayload {
  isActive: boolean;
}

export interface AgentTransactionAgentDetails {
  agentId?: string | null;
  agentName?: string | null;
  emailAddress?: string | null;
  phoneNumber?: string | null;
}

export interface AgentTransactionDetails {
  transactionId?: string | null;
  amountNgn?: string | null;
  equivalentAmount?: string | null;
  currency?: string | null;
  exchangeRate?: string | null;
  dateInitiated?: string | null;
  timeInitiated?: string | null;
  purpose?: string | null;
  destinationCountry?: string | null;
  formAId?: string | null;
  disbursementMethod?: string | null;
}

export interface AgentTransactionRequiredDocuments {
  bvn?: string | null;
  nin?: string | null;
  tin?: string | null;
  taxClearanceNumber?: string | null;
  documentsCount?: number | null;
  passport?: string | null;
  visa?: string | null;
  returnTicket?: string | null;
  schoolAdmission?: string | null;
  invoice?: string | null;
  receipt?: string | null;
}

export interface AgentTransactionPaymentDetails {
  transactionId?: string | null;
  transactionDate?: string | null;
  transactionTime?: string | null;
  transactionReceipt?: string | null;
  paidTo?: string | null;
  bankName?: string | null;
}

export interface AgentTransactionSettlementDetails {
  settlementId?: string | null;
  settlementDate?: string | null;
  settlementTime?: string | null;
  settlementReceipt?: string | null;
  settlementStructureCash?: string | null;
  settlementStructurePrepaidCard?: string | null;
  seventyFivePercentPaidInto?: string | null;
  settlementStatus?: string | null;
}

export interface AgentSingleTransactionData {
  agentDetails?: AgentTransactionAgentDetails | null;
  transactionDetails?: AgentTransactionDetails | null;
  requiredDocuments?: AgentTransactionRequiredDocuments | null;
  paymentDetails?: AgentTransactionPaymentDetails | null;
  transactionSettlement?: AgentTransactionSettlementDetails | null;
}

export interface UpdateAdminUserStatusPayload {
  isActive: boolean;
  reason: string;
}

type RolePermissionAction = "can.view" | "can.create" | "can.edit" | "can.delete";
type RolePermissionScope = "MODULE" | "ROLES" | "USERS";

export interface CreateRolePayload {
  name: string;
  description: string;
  branch: string;
  department: string;
  isDefault: boolean;
  permissions: Partial<Record<string, Partial<Record<RolePermissionScope, RolePermissionAction[]>>>>;
}

export interface AdminRoleDetails {
  id: string;
  name: string;
  description: string | null;
  permissions: Record<string, Record<string, string[]>>;
  branch: string | null;
  departmentId: string | null;
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
  createdById: string | null;
  _count: {
    users: number;
  };
}

export interface FranchiseStatsData {
  total: number;
  active: number;
  deactivated: number;
  pendingApproval: number;
}

export interface FranchiseBranchStats {
  total: number;
  active: number;
  deactivated: number;
  pending: number;
}

export interface FranchiseDetailsData {
  id: string;
  franchiseName: string;
  contactPerson: string;
  email: string;
  phoneNumber: string;
  altPhoneNumber: string;
  state: string;
  address: string;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  branchStats: FranchiseBranchStats;
}

export interface BranchStatsData {
  total: number;
  active: number;
  deactivated: number;
}

export interface BranchListItemData {
  id: string;
  branchName: string;
  branchManager: string;
  email: string;
  address: string;
  status: string;
  isActive: boolean;
}

export interface BranchDetailsData {
  id: string;
  totalAgents: number;
  franchiseId: string | null;
  name: string;
  branchEmail: string;
  state: string;
  city: string;
  address: string;
  branchManager: string;
  email: string;
  phoneNumber: string;
  agentName: string | null;
  agentEmail: string | null;
  agentId: string | null;
  agentPhoneNumber: string | null;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBranchPayload {
  branchName: string;
  branchEmail: string;
  state: string;
  city: string;
  address: string;
  branchManager: string;
  email: string;
  phoneNumber: string;
  agentName?: string;
  agentEmail?: string;
  agentId?: string;
  agentPhoneNumber?: string;
}

export interface UpdateBranchStatusPayload {
  status: boolean;
}

export type BranchAgentListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
};

export interface BranchAgentListItemData {
  id?: string | number;
  agentId?: string | number;
  userId?: string | number;
  fullName?: string;
  agentName?: string;
  name?: string;
  phone?: string;
  phoneNumber?: string;
  email?: string;
  emailAddress?: string;
  totalTransactions?: number | string;
  transactionCount?: number | string;
  numberOfTransactions?: number | string;
  transactionVolume?: number | string;
  totalTransactionVolume?: number | string;
  totalVolume?: number | string;
  isActive?: boolean;
  status?: string;
}

export type BranchAgentExportParams = {
  search?: string;
  isActive?: boolean;
};

export type BranchTransactionListParams = AdminTransactionListParams;

export type BranchTransactionExportParams = {
  search?: string;
  status?: string;
};

export interface CreateFranchisePayload {
  franchiseName: string;
  state: string;
  address: string;
  contactPersonName: string;
  email: string;
  phoneNumber: string;
  altPhoneNumber: string;
}

export type UpdateFranchisePayload = CreateFranchisePayload;
export interface UpdateFranchiseStatusPayload {
  status: boolean;
}

export interface OutletStatesData {
  states: string[];
}

export type PickupStationListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  state?: string;
};

export interface PickupStationListItemData {
  id: string;
  stationName: string;
  stationEmail: string;
  phoneNumber: string;
  state: string;
  region: string;
  physicalAddress: string;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePickupStationPayload {
  stationName: string;
  physicalAddress: string;
  state: string;
  region: string;
  stationEmail: string;
  phoneNumber: string;
  status: string;
}

export interface UpdatePickupStationPayload {
  stationName: string;
  physicalAddress: string;
  state: string;
  region: string;
  stationEmail: string;
  phoneNumber: string;
  status: string;
  isActive: boolean;
}

export interface PickupStationDetailsData {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  state: string;
  region: string;
  address: string;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PickupStationRequestListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
};

export interface PickupStationRequestCustomer {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
}

export interface PickupStationRequestTransaction {
  id: string;
  referenceNumber: string;
  type: string;
  transactionMode: string | null;
}

export interface PickupStationRequestListItemData {
  requestId: string;
  pickupStationId: string;
  pickupStationName: string;
  pickupCode: string;
  status: string;
  amount: string;
  currency: string;
  recipientName: string | null;
  recipientPhone: string | null;
  pickupState: string;
  pickupCity: string;
  scheduledPickupDate: string | null;
  scheduledPickupTime: string | null;
  expiryDate: string;
  pickedUpAt: string | null;
  createdAt: string;
  customer: PickupStationRequestCustomer;
  transaction: PickupStationRequestTransaction;
}

export type BranchListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
};

export interface TicketAttachment {
  id: string;
  ticketId: string;
  fileUrl: string;
  fileName: string | null;
  fileSize: number | null;
  mimeType: string | null;
  createdAt: string;
}

export interface TicketComment {
  id: string;
  ticketId: string;
  adminId: string | null;
  message: string;
  createdAt: string;
  updatedAt?: string;
}

export interface TicketCommentAdmin {
  id: string;
  fullName: string;
}

export interface TicketCommentItem {
  id: string;
  message: string;
  createdAt: string;
  admin: TicketCommentAdmin | null;
}

export interface AddTicketCommentPayload {
  message: string;
}

export type TicketStatusCode =
  | "OPEN"
  | "IN_PROGRESS"
  | "RESOLVED"
  | "REOPENED"
  | "CLOSED";

export interface TicketStatusOptionItem {
  status: TicketStatusCode;
  note: string;
  condition?: string;
}

export interface AssignTicketPayload {
  adminId: string;
}

export interface ManagementAdminUserItem {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  roleName: string | null;
  departmentName: string | null;
}

export interface TicketDetailsResponseData {
  id: string;
  reference: string;
  customerId: string;
  customerName?: string | null;
  customerEmail?: string | null;
  customerPhoneNumber?: string | null;
  customer?: {
    id: string;
    fullName: string | null;
    email: string | null;
    phoneNumber: string | null;
  } | null;
  caseType: string;
  description: string | null;
  priority: string;
  status: string;
  assignedAgentId: string | null;
  assignedAgent?: {
    id: string;
    fullName: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
  dateAssigned?: string | null;
  createdBy?: string | null;
  attachments: TicketAttachment[];
  comments: TicketComment[];
}

export interface UpdateTicketStatusPayload {
  status: "IN_PROGRESS" | "RESOLVED" | "REOPENED" | "CLOSED" | "OPEN";
  notes: string;
}

export type AdminTransactionListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  step?: string;
  type?: string;
  group?: "BUY" | "SELL" | "REMITTANCE";
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

export type AdminWalletListParams = {
  page?: number;
  limit?: number;
  search?: string;
  sortOrder?: "asc" | "desc";
};

export interface AdminWalletListItem {
  id: string;
  walletId: string;
  userId: string;
  customerName: string;
  balance: number;
  currency: string;
  isActive: boolean;
  totalDebits: number;
  totalCredits: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdminWalletDetail {
  id: string;
  walletId: string;
  customerId: string;
  userId: string;
  customerName: string;
  balance: number;
  currency: string;
  isActive: boolean;
  totalDebits: number;
  totalDebitCount: number;
  totalCredits: number;
  totalCreditCount: number;
  createdAt: string;
  updatedAt: string;
}

export type AdminWalletLedgerParams = {
  page?: number;
  limit?: number;
  type?: "" | "DEBIT" | "CREDIT";
  status?: string;
  search?: string;
};

export interface AdminWalletLedgerEntry {
  id: string;
  type: "DEBIT" | "CREDIT";
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  description: string;
  status: string;
  linkedTransaction: AdminLedgerLinkedTransaction | null;
  transactionRef: string;
  matchStatus: string | null;
  transactionId: string;
  sessionId: string | null;
  createdAt: string;
  displayStatus?: string;
  isFlagged?: boolean;
}

export interface AdminLedgerLinkedTransaction {
  id: string;
  referenceNumber: string;
  type: string;
  status: string;
  foreignAmount: number;
  nairaEquivalent: number;
  currency: string;
  createdAt: string;
}

export interface AdminLedgerApprovalProcess {
  isApprovalOfficer: boolean;
  approvalState: string | null;
  pendingAssignees: unknown[];
  workflowStages: unknown[];
}

export interface AdminLedgerEntryDetail extends AdminWalletLedgerEntry {
  walletId: string;
  linkedTransactionId: string | null;
  linkedTransaction: AdminLedgerLinkedTransaction | null;
  isFlagged: boolean;
  flagReason: string | null;
  flaggedBy: string | null;
  flaggedAt: string | null;
  refundStatus: string | null;
  refundedBy: string | null;
  refundedAt: string | null;
  disbursementStatus: string | null;
  disbursedBy: string | null;
  disbursedAt: string | null;
  updatedAt: string;
  notes: unknown[];
  approvalProcess: AdminLedgerApprovalProcess;
}

export interface AdminLedgerEntryNote {
  id: string;
  note: string;
  adminId: string;
  adminName: string;
  createdAt: string;
}

export type AdminLedgerNotesParams = {
  page?: number;
  limit?: number;
};

export interface AdminLedgerAuditLog {
  id: string;
  adminId: string;
  adminName: string;
  adminEmail: string;
  actionType: string;
  actionLabel: string;
  previousState: string | null;
  newState: string | null;
  reason: string | null;
  metadata: Record<string, unknown> | null;
  status: string;
  ipAddress: string | null;
  userAgent: string | null;
  performedAt: string;
}

export type AdminLedgerAuditLogsParams = {
  page?: number;
  limit?: number;
};

export interface AdminTransactionSearchItem {
  id: string;
  customerName: string;
  dateAndId: {
    date: string;
    reference: string;
  };
  transactionType: string;
  transactionMode: string | null;
  transactionStage: string;
  workflowStage: string;
  transactionValue: number;
  currency: string;
  status: string;
}

export type AdminComplianceReportsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: "" | "PENDING" | "SUCCESS" | "FAILED" | "COMPLETED";
  fileType?: string;
  channel?: string;
};

export type AdminComplianceReportsExportParams = {
  search?: string;
  status?: "" | "PENDING" | "SUCCESS" | "FAILED";
};

export interface AdminComplianceReportListItem {
  id: string;
  reportName: string;
  reportingDate: string;
  fileType: string;
  status: string;
  channel: string;
  reference: string;
  url: string | null;
  createdAt: string;
}

export interface AdminComplianceReportDetailsData {
  reportName: string;
  type: string;
  fileType: string;
  channel: string;
  status: string;
  reference: string;
  submittedOn: string;
  reportDate: string;
  endDate: string | null;
  fileUrl: string | null;
  fileSize: string | number | null;
}

export interface AdminComplianceDashboardData {
  overview: {
    submittedReports: number;
    pendingSubmissions: number;
    failedSubmissions: number;
    rejectedReports: number;
  };
  insights: {
    sla: {
      complianceRate: number;
      onTime: number;
      late: number;
      missed: number;
      trend: {
        delta: number;
      };
      target: number;
    };
    screening: {
      passed: number;
      flagged: number;
      rejected: number;
      pendingReview: number;
      totalScreened: number;
    };
    fxSold: {
      PTA: number;
      BTA: number;
      School: number;
      Medical: number;
      Imports: number;
      total: number;
    };
  };
}

export type AdminRegulatoryAuditLogsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  severity?: "" | "INFO" | "WARNING" | "ERROR" | "CRITICAL";
};

export interface AdminRegulatoryAuditLogListItem {
  id: string;
  timestamp: string;
  userOrSystem: string;
  actionPerformed: string;
  actionResult: string;
  moduleSection: string;
  auditId: string;
}

export interface AdminRegulatoryAuditLogDetailsData {
  timestamp: string;
  source: string;
  description: string;
  duplicate: boolean;
  result: string;
  auditId: string;
  fileUrl: string | null;
  user: string;
}

export type AdminRegulatoryLogsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: "" | "PENDING" | "SUCCESS" | "FAILED" | "COMPLETED";
};

export interface AdminRegulatoryLogListItem {
  id: string;
  timestamp: string;
  userOrSystem: string;
  actionPerformed: string;
  actionResult: string;
  moduleSection: string;
  regulatoryId: string;
}

export interface AdminRegulatoryLogDetailsData {
  timestamp: string;
  source: string;
  description: string;
  duplicate: boolean;
  response: string;
  result: string;
  regulatoryId: string;
  moduleSection: string;
  fileUrl: string | null;
}

export type AdminTrmsSubmissionsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: "" | "BUSY" | "AWAITING_VERIFICATION" | "APPROVED" | "REJECTED";
};

export interface AdminTrmsSubmissionListItem {
  id: string;
  transactionId: string;
  customerName: string;
  currencyPair: string;
  type: string;
  amount: string;
  documents: number;
  status: string;
  createdAt: string;
}

export interface AdminTrmsSubmissionDetailsData {
  applicantName: string;
  transactionId: string;
  type: string;
  currencyPair: string;
  amount: string;
  documents: number;
  status: string;
  formAId: string | null;
  submittedOn: string;
  fileUrl: string | null;
}

export interface AdminTrmsDashboardData {
  submittedReports: number;
  pendingSubmissions: number;
  failedSubmissions: number;
  rejectedReports: number;
}

export interface AdminCbnFnStatsData {
  dailyFxSalesAllocations: number;
  fnWindowDailyReports: number;
  activeComplianceReports: number;
}

export type AdminCbnFnReportListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  search?: string;
  status?: "" | "Pending" | "Submitted" | "Completed" | "Failed";
  page?: number;
  limit?: number;
};

export interface AdminCbnFnReportListItem {
  id: string;
  reportName: string;
  reportType: string;
  status: string;
  channel: string;
  reference: string;
  createdAt: string;
  fileType: string;
}

export interface AdminCbnFnReportDetailsData {
  reportName: string;
  type: string;
  fileType: string;
  channel: string;
  status: string;
  reference: string;
  lastAction: string;
  submissionTime: string;
  cbnCode: string | null;
  errorCode: string | null;
  fileSize: number | string | null;
  fileUrl: string;
}

export interface AdminTransactionStatsData {
  underReview: number;
  complianceReview: number;
  operationsReview: number;
  rejected: number;
  requestInformation: number;
  approved: number;
}

export interface AdminUnsettledBalanceBreakdownItem {
  currency: string;
  totalForeignAmount: number;
  totalNairaEquivalent: number;
  count: number;
}

export interface AdminUnsettledBalanceData {
  totalUnsettledNairaBalance: number;
  comparisonLimit: number;
  color: "Red" | "Amber" | "Green" | string;
  breakdown: AdminUnsettledBalanceBreakdownItem[];
}

export interface WorkflowStatsData {
  pending: number;
  completed: number;
  rejected: number;
}

export type AdminWorkflowActionsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  status?: string;
  module?: string;
  search?: string;
};

export interface AdminWorkflowActionListItem {
  id: string;
  module: string;
  workflowAction: string;
  actionNeeded: string;
  status: string;
  dateInitiated: string;
  escalationMinutes: number;
  title: string;
}

export interface WorkflowManagementStatsData {
  totalWorkflows: number;
  activeWorkflows: number;
  deactivatedWorkflows: number;
}

export type AdminWorkflowManagementListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: "" | "Active" | "Deactivated" | "Draft";
};

export interface AdminWorkflowManagementListItem {
  id: string;
  displayId: string;
  workflowName: string;
  workflowType: string;
  workflowAction: string;
  status: string;
  dateCreated: string;
}

export interface WorkflowTemplateStageAssignee {
  adminId: string;
  order: number;
  adminName?: string;
  roleName?: string;
  adminEmail?: string;
}

export interface WorkflowTemplateStageEscalationAdmin {
  id: string;
  fullName: string;
  email: string;
}

export interface WorkflowTemplateStage {
  id: string;
  name: string;
  type: string;
  escalationMinutes: number;
  escalationAdminId?: string | null;
  escalationAdmin?: WorkflowTemplateStageEscalationAdmin | null;
  order: number;
  assignees: WorkflowTemplateStageAssignee[];
}

export interface WorkflowTemplateDetailsData {
  id: string;
  name: string;
  description: string;
  type: string;
  approvalType?: string | null;
  minAmount?: string | number | null;
  maxAmount?: string | number | null;
  processType: string;
  action: string;
  status: string;
  escalationMinutes: number;
  hasPtaRequest: boolean;
  departmentId: string | null;
  branchId: string | null;
  createdAt?: string;
  branchName?: string | null;
  departmentName?: string | null;
  stages: WorkflowTemplateStage[];
}

export interface WorkflowTemplateUpdateStageAssigneePayload {
  adminId: string;
  order: number;
}

export interface WorkflowTemplateUpdateStagePayload {
  id?: string;
  name: string;
  type: string;
  order: number;
  escalationMinutes: number;
  escalationAdminId?: string | null;
  assignees: WorkflowTemplateUpdateStageAssigneePayload[];
}

export interface WorkflowTemplateUpdatePayload {
  name: string;
  description: string;
  type: "REVIEW" | "APPROVAL";
  approvalType?: "TRANSACTION" | "REFUND" | "RATE" | "DISBURSEMENT" | "FX_CASH_DISBURSEMENT";
  minAmount?: number | null;
  maxAmount?: number | null;
  processType: "RIGID_LINEAR" | "FLEXIBLE";
  action: string;
  escalationMinutes: number;
  hasPtaRequest: boolean;
  stages: WorkflowTemplateUpdateStagePayload[];
}

export interface AdminTransactionDetailsPayload {
  transactionValueFx?: number | string | null;
  transactionValueNgn?: number | string | null;
  requesterType?: string | null;
  bvnNumber?: string | null;
  numberOfDocuments?: number | string | null;
  pickupLocation?: string | null;
  paymentDetails?: AgentTransactionPaymentDetails | null;
  transactionSettlement?: AgentTransactionSettlementDetails | null;
}

/** Assignee on a transaction workflow stage (id shape may vary by API). */
export interface AdminTransactionApprovalStageAssignee {
  id?: string;
  adminId?: string;
  userId?: string;
  adminName?: string;
  roleName?: string;
}

export interface AdminTransactionApprovalWorkflowStage {
  stageId?: string;
  name?: string;
  order?: number;
  isCurrent?: boolean;
  assignees?: AdminTransactionApprovalStageAssignee[] | null;
}

export interface AdminTransactionApprovalProcess {
  name?: string;
  approvalType?: string | null;
  workflowStages?: AdminTransactionApprovalWorkflowStage[] | null;
  pendingAssignees?: AdminTransactionApprovalStageAssignee[] | null;
  isApprovalOfficer?: boolean;
  approvalState?: string;
  currentOrder?: number | null;
}

export interface AdminTransactionTransientWalletEntry {
  id: string;
  walletId: string;
  type?: "DEBIT" | "CREDIT" | string;
}

export interface AdminTransactionDetailsData {
  id: string;
  reference: string;
  date: string;
  time: string;
  customerName: string;
  customerType: string;
  customerTransientWalletId?: string | null;
  transientWalletEntries?: AdminTransactionTransientWalletEntry[] | null;
  transactionType: string;
  fxType: string;
  transactionStage: string;
  workflowStage: string;
  requestStatus: string;
  details: AdminTransactionDetailsPayload | null;
  raw?: Record<string, unknown> | null;
  approvalProcess?: AdminTransactionApprovalProcess | null;
  /** Always-available disbursement approval workflow, independent of which process is currently active (see approvalProcess). */
  disbursementApprovalProcess?: AdminTransactionApprovalProcess | null;
  /** Always-available refund approval workflow, independent of which process is currently active (see approvalProcess). */
  refundApprovalProcess?: AdminTransactionApprovalProcess | null;
  /** Flat workflow line (same ids as raw.history) carrying admin name/role for each completed action. */
  workflowLine?: RateWorkflowLineItem[] | null;
  paymentDetails?: AgentTransactionPaymentDetails | null;
  transactionSettlement?: AgentTransactionSettlementDetails | null;
}

export type FranchiseTransactionListParams = AdminTransactionListParams;

export interface FranchiseTransactionListItemData {
  id: string;
  transactionId?: string | null;
  reference?: string | null;
  type?: string | null;
  transactionType?: string | null;
  status?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  date?: string | null;
  transactionDate?: string | null;
  branchName?: string | null;
  agentName?: string | null;
  branch?: {
    name?: string | null;
  } | null;
  agent?: {
    fullName?: string | null;
    name?: string | null;
  } | null;
}

export interface ReportModuleItem {
  key: string;
  name: string;
  description?: string;
}

export interface GenerateReportPayload {
  module: string;
  startDate: string;
  endDate: string;
  format: "CSV" | "PDF";
}

export interface GeneratedReportFile {
  blob: Blob;
  fileName: string | null;
}

function extractFilenameFromContentDisposition(contentDisposition: string | null): string | null {
  if (!contentDisposition) {
    return null;
  }

  const utf8Match = contentDisposition.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1]).replace(/^["']|["']$/g, "");
    } catch {
      return utf8Match[1].replace(/^["']|["']$/g, "");
    }
  }

  const basicMatch = contentDisposition.match(/filename\s*=\s*("?)([^";]+)\1/i);
  if (basicMatch?.[2]) {
    return basicMatch[2].trim();
  }

  return null;
}

export type FranchiseListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
};

export type RateListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: "" | "active" | "deactivated" | "expired" | "scheduled" | "pending_approval";
};

export type RateExportParams = {
  search?: string;
  status?: "" | "active" | "deactivated" | "expired" | "scheduled" | "pending_approval";
};

export interface CreateRatePayload {
  fromCurrency: string;
  toCurrency: string;
  buyRate: number;
  sellRate: number;
  validFrom: string;
  validUntil: string;
  note?: string;
}

export interface RateWorkflowLineItem {
  id: string;
  timestamp: string;
  adminId?: string;
  adminName?: string;
  adminRole?: string;
  title?: string;
  outcome?: string;
  comment?: string | null;
  action?: string;
}

export interface RateDetailsData {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  rate?: string | number | null;
  buyRate: string | number;
  sellRate: string | number;
  source?: string | null;
  note?: string | null;
  validFrom: string;
  validUntil: string;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  status?: string | null;
  isApproved?: boolean;
  workflowTemplateId?: string | null;
  currentWorkflowStageId?: string | null;
  approvalProcess?: AdminTransactionApprovalProcess | null;
  workflowLine?: RateWorkflowLineItem[] | null;
}

export interface SettlementDashboardStats {
  currentBalance: number;
  pendingReconciliation: number;
  totalEscrowAccounts: number;
}

export interface FxInventoryStats {
  totalDisbursements: number;
  totalLodgments: number;
  pendingApprovals: number;
  approvedDisbursements: number;
  disbursementsByStatus: Record<string, number>;
  lodgmentsByStatus: Record<string, number>;
}

export type FxInventoryAgentsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
};

export type FxInventoryAgentOverviewParams = {
  currency?: string;
  dateFrom?: string;
  dateTo?: string;
};

export type FxInventorySummaryParams = {
  currency?: string;
  dateFrom?: string;
  dateTo?: string;
};

export interface FxInventorySummaryBranch {
  branchId: string;
  branchName: string;
  branchCode: string;
  totalBalance: number;
  hqBalance: number;
  agentBalance: number;
  agentCount: number;
}

export interface FxInventorySummaryCurrency {
  currency: string;
  totalBalance: number;
  hqBalance: number;
  agentBalance: number;
  branches: FxInventorySummaryBranch[];
}

export interface FxInventorySummary {
  currencies: FxInventorySummaryCurrency[];
}

export interface FxInventoryAgentOverview {
  agentId: string;
  agentName: string;
  currency: string;
  period: {
    from: string;
    to: string;
  };
  availableFxInventory: number;
  ngnCashAvailable: number;
  pendingSettlements: number;
  cashLodgement: number;
  totalFxPurchased: number;
  totalFxSold: number;
  totalTransactions: number;
}

export type FxInventoryAgentPositionStatus = "reconciled" | "variance";

export type FxInventoryAgentPositionParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  status?: FxInventoryAgentPositionStatus;
  currency?: string;
  dateFrom?: string;
  dateTo?: string;
};

export interface FxInventoryAgentPositionRow {
  currency: string;
  openingBalance: number | null;
  disbursedFromAdmin: number | null;
  purchasedFromCustomers: number | null;
  soldToCustomers: number | null;
  lodgedToHq: number | null;
  closingBalance: number | null;
  physicalCount: number | null;
  variance: number | null;
}

export interface FxInventoryAgentPosition {
  agentId: string;
  agentName: string;
  period: {
    from: string;
    to: string;
  };
  rows: FxInventoryAgentPositionRow[];
  total: FxInventoryAgentPositionRow;
}

export interface RecordFxInventoryPhysicalCountPayload {
  currency: string;
  countedAmount: number;
  countDate?: string;
  notes?: string;
}

export interface FxInventoryAgentListItem {
  agentId: string;
  name: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  branchId: string;
  branchName: string;
  totalDisbursements: number;
  totalLodgments: number;
}

export type FxInventoryLodgmentStatus =
  | "PENDING_VERIFICATION"
  | "CONFIRMED"
  | "REJECTED";

export type FxInventoryLodgmentsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: FxInventoryLodgmentStatus;
  agentId?: string;
  currency?: string;
  dateFrom?: string;
  dateTo?: string;
};

export interface FxInventoryLodgmentListItem {
  id: string;
  referenceNumber: string;
  agentId: string;
  agentName: string;
  branchId: string;
  currency: string;
  statedAmount: number;
  confirmedAmount: number | null;
  varianceAmount: number | null;
  notes: string | null;
  status: string;
  submittedAt: string;
}

export interface FxInventoryLodgmentAgent {
  id: string;
  name: string;
  email: string;
}

export interface FxInventoryLodgmentDetail {
  id: string;
  referenceNumber: string;
  status: string;
  agent: FxInventoryLodgmentAgent;
  branchId: string;
  currency: string;
  statedAmount: number;
  confirmedAmount: number | null;
  varianceAmount: number | null;
  notes: string | null;
  submittedAt: string;
  confirmedBy: string | null;
  confirmedByName: string | null;
  confirmedAt: string | null;
  rejectedBy: string | null;
  rejectedByName: string | null;
  rejectedAt: string | null;
  decisionReason: string | null;
}

export interface ConfirmFxInventoryLodgmentPayload {
  confirmedAmount: number;
  reason: string;
}

export interface RejectFxInventoryLodgmentPayload {
  reason: string;
}

export type FxInventoryDisbursementStatus =
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "COMPLETED";

export type FxInventoryDisbursementsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
  search?: string;
  status?: FxInventoryDisbursementStatus;
  agentId?: string;
  branchId?: string;
  currency?: string;
  dateFrom?: string;
  dateTo?: string;
};

export interface FxInventoryDisbursementListItem {
  id: string;
  referenceNumber: string;
  agentId: string;
  agentName: string;
  branchId: string;
  currency: string;
  amount: number;
  purpose: string | null;
  status: string;
  autoApproved: boolean;
  initiatedBy: string | null;
  initiatedAt: string;
  approvedBy: string | null;
  approvedAt: string | null;
  rejectedBy: string | null;
  rejectedAt: string | null;
  decisionReason: string | null;
}

export interface CreateFxInventoryDisbursementPayload {
  agentId: string;
  amount: number;
  currency: string;
  purpose?: string;
}

export interface FxInventoryDisbursementWorkflowLineItem {
  id: string;
  timestamp: string;
  adminId?: string | null;
  adminName?: string | null;
  adminRole?: string | null;
  title?: string | null;
  outcome?: string | null;
  comment?: string | null;
  action?: string | null;
}

export interface FxInventoryDisbursementApprovalDetail {
  id: string;
  referenceNumber: string;
  status: string;
  agent: FxInventoryLodgmentAgent;
  currency: string;
  amount: number;
  purpose: string | null;
  requestedAt: string;
  initiator: {
    name: string;
    email: string;
  } | null;
  currentInventoryBalance: number | null;
  balanceAfterDisbursement: number | null;
  approvalProcess: AdminTransactionApprovalProcess | null;
  workflowLine: FxInventoryDisbursementWorkflowLineItem[] | null;
}

export interface ApproveFxInventoryDisbursementPayload {
  reason: string;
}

export interface RejectFxInventoryDisbursementPayload {
  reason: string;
}

export interface AdminNotificationItem {
  id: string;
  userId: string;
  notificationId: string;
  title: string;
  body: string;
  icon: string | null;
  actionUrl: string | null;
  data: Record<string, unknown> | null;
  isRead: boolean;
  readAt: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type AdminNotificationsListParams = Record<
  string,
  string | number | boolean | null | undefined
> & {
  page?: number;
  limit?: number;
};

export const adminApi = {
  // ==================== Auth ====================
  auth: {
    login: (data: { email: string; password: string }) =>
      apiClient.post<ApiResponse<LoginResponseData>>(
        API_ENDPOINTS.admin.auth.login,
        data,
        { skipAuth: true }
      ),

    verifyLogin: (data: { otp: string; email: string }) =>
      apiClient.post<ApiResponse<AdminUser>>(
        API_ENDPOINTS.admin.auth.verifyLogin,
        data,
        { skipAuth: true }
      ),

    forgotPassword: (data: { email: string }) =>
      apiClient.post<ApiResponse<null>>(
        API_ENDPOINTS.admin.auth.forgotPassword,
        data,
        { skipAuth: true }
      ),

    validateOtp: (data: { otp: string }) =>
      apiClient.post<ApiResponse<ValidateOtpResponseData>>(
        API_ENDPOINTS.admin.auth.otp.validate,
        data,
        { skipAuth: true }
      ),

    resetPassword: (data: { resetToken: string; password: string }) =>
      apiClient.post<ApiResponse<null>>(
        API_ENDPOINTS.admin.auth.resetPassword,
        data,
        { skipAuth: true }
      ),

    verifyOldPassword: (data: { oldPassword: string }) =>
      apiClient.post<ApiResponse<VerifyOldPasswordResponseData>>(
        API_ENDPOINTS.admin.auth.password.verifyOld,
        data
      ),

    changePassword: (data: { changeToken: string; newPassword: string }) =>
      apiClient.post<ApiResponse<null>>(
        API_ENDPOINTS.admin.auth.password.change,
        data
      ),

    logout: () =>
      apiClient.post<ApiResponse<null>>(API_ENDPOINTS.admin.auth.logout),
  },

  // ==================== Dashboard ====================
  dashboard: {
    getStats: (params?: { startDate?: string; endDate?: string; range?: string; txnType?: string }) =>
      apiClient.get<ApiResponse<AdminDashboardData>>(
        API_ENDPOINTS.admin.dashboard,
        { params }
      ),

    getPendingApprovals: () =>
      apiClient.get<ApiResponse<unknown[]>>(API_ENDPOINTS.admin.pendingApprovals),
  },

  // ==================== Notifications ====================
  notifications: {
    getAllNotifications: (params?: AdminNotificationsListParams) =>
      apiClient.get<ApiResponse<AdminNotificationItem[]>>(
        API_ENDPOINTS.admin.notifications.all,
        { params }
      ),

    getUnreadNotifications: (params?: AdminNotificationsListParams) =>
      apiClient.get<ApiResponse<AdminNotificationItem[]>>(
        API_ENDPOINTS.admin.notifications.unread,
        { params }
      ),

    getUnreadNotificationCount: () =>
      apiClient.get<ApiResponse<{ count: number }>>(
        API_ENDPOINTS.admin.notifications.unreadCount
      ),

    markNotificationAsRead: (id: string) =>
      apiClient.post<ApiResponse<unknown>>(API_ENDPOINTS.admin.notifications.markRead(id)),
  },

  // ==================== Audit Trail ====================
  auditTrail: {
    list: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      module?: string;
      status?: string;
      dateFrom?: string;
      dateTo?: string;
    }) =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.auditTrail, {
        params,
      }),

    export: async (params?: {
      search?: string;
      module?: string;
      status?: string;
      dateFrom?: string;
      dateTo?: string;
    }) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.auditTrailExport,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },
  },

  // ==================== Agent ====================
  agent: {
    list: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      isActive?: boolean;
      branch?: string;
      fromDate?: string;
      toDate?: string;
      sort?: string;
    }) =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.agent.list,
        { params }
      ),

    getAll: () =>
      apiClient.get<ApiResponse<AgentAllData[]>>(API_ENDPOINTS.admin.agent.all),

    export: async (params?: {
      search?: string;
      isActive?: boolean;
      branch?: string;
      fromDate?: string;
      toDate?: string;
      sort?: string;
    }) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.agent.export,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getStats: () =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.agent.stats
      ),

    getById: (id: string) =>
      apiClient.get<ApiResponse<AgentDetailsResponseData>>(
        API_ENDPOINTS.admin.agent.getById(id)
      ),

    transactions: (
      id: string,
      params?: {
        page?: number;
        limit?: number;
        search?: string;
        status?: string;
        dateFrom?: string;
        dateTo?: string;
      }
    ) =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.agent.transactions(id),
        { params }
      ),

    transactionsExport: async (
      id: string,
      params?: {
        search?: string;
        status?: string;
        dateFrom?: string;
        dateTo?: string;
      }
    ) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.agent.transactionsExport(id),
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getTransactionById: (id: string, transactionId: string) =>
      apiClient.get<ApiResponse<AgentSingleTransactionData>>(
        API_ENDPOINTS.admin.agent.getTransactionById(id, transactionId)
      ),

    downloadTransactionReceipt: (id: string, transactionId: string): Promise<ApiDownloadResponse> =>
      apiClient.download(
        API_ENDPOINTS.admin.agent.downloadTransactionReceipt(id, transactionId)
      ),

    updateStatus: (id: string, data: UpdateAgentStatusPayload) =>
      apiClient.patch<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.agent.updateStatus(id),
        data
      ),

    update: (id: string, data: FormData) =>
      apiClient.patch<ApiResponse<unknown>>(API_ENDPOINTS.admin.agent.getById(id), data),

    create: (data: FormData) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.agent.list,
        data
      ),
  },

  // ==================== Customers ====================
  customers: {
    list: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      isActive?: boolean;
    }) =>
      apiClient.get<ApiResponse<unknown[]>>(API_ENDPOINTS.admin.customers.list, {
        params,
      }),

    export: async (params?: {
      search?: string;
      isActive?: boolean;
    }) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.customers.export,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getAll: () =>
      apiClient.get<ApiResponse<unknown[]>>(API_ENDPOINTS.admin.customers.all),

    getCounts: () =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.customers.counts),

    getById: (userId: string) =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.customers.getById(userId)),

    deactivate: (userId: string) =>
      apiClient.patch<ApiResponse<unknown>>(API_ENDPOINTS.admin.customers.deactivate(userId)),

    toggleStatus: (userId: string, data: UpdateCustomerStatusPayload) =>
      apiClient.patch<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.customers.toggleStatus(userId),
        data
      ),

    unlock: (userId: string) =>
      apiClient.patch<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.customers.unlock(userId)
      ),

    transactions: (
      userId: string,
      params?: {
        page?: number;
        limit?: number;
        status?: string;
        type?: string;
        group?: "BUY" | "SELL" | "REMITTANCE";
        search?: string;
      }
    ) =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.customers.transactions(userId),
        { params }
      ),

    exportTransactions: async (
      userId: string,
      params?: {
        status?: string;
        type?: string;
        group?: "BUY" | "SELL" | "REMITTANCE";
        search?: string;
      }
    ) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.customers.transactionsExport(userId),
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    flags: {
      list: (userId: string) =>
        apiClient.get<ApiResponse<unknown[]>>(
          API_ENDPOINTS.admin.customers.flags.list(userId)
        ),

      create: (userId: string, data: { reason: string; type: string }) =>
        apiClient.post<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.customers.flags.create(userId),
          data
        ),

      getAll: () =>
        apiClient.get<ApiResponse<unknown[]>>(API_ENDPOINTS.admin.customers.flags.all),

      updateStatus: (flagId: string, data: { status: string }) =>
        apiClient.patch<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.customers.flags.updateStatus(flagId),
          data
        ),
    },
  },

  // ==================== Tickets ====================
  tickets: {
    list: (params?: {
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
      category?: string;
      priority?: string;
    }) =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.tickets.list, {
        params,
      }),

    export: async (params?: {
      search?: string;
      status?: string;
      category?: string;
      priority?: string;
    }) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.tickets.export,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    create: (data: FormData) =>
      apiClient.post<ApiResponse<unknown>>(API_ENDPOINTS.admin.tickets.create, data),

    update: (id: string, data: FormData) =>
      apiClient.patch<ApiResponse<unknown>>(API_ENDPOINTS.admin.tickets.update(id), data),

    getStats: () =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.tickets.stats),

    getCaseTypes: () =>
      apiClient.get<ApiResponse<string[]>>(API_ENDPOINTS.admin.tickets.caseTypes),

    getStatuses: () =>
      apiClient.get<ApiResponse<TicketStatusOptionItem[]>>(
        API_ENDPOINTS.admin.tickets.statuses
      ),

    getById: (id: string) =>
      apiClient.get<ApiResponse<TicketDetailsResponseData>>(
        API_ENDPOINTS.admin.tickets.getById(id)
      ),

    getComments: (id: string) =>
      apiClient.get<ApiResponse<TicketCommentItem[]>>(
        API_ENDPOINTS.admin.tickets.comments(id)
      ),

    addComment: (id: string, data: AddTicketCommentPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.tickets.comments(id),
        data
      ),

    assign: (id: string, data: AssignTicketPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.tickets.assign(id),
        data
      ),

    updateStatus: (id: string, data: UpdateTicketStatusPayload) =>
      apiClient.patch<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.tickets.updateStatus(id),
        data
      ),
  },

  // ==================== Rate ====================
  rate: {
    list: (params?: RateListParams) =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.rate.list, {
        params,
      }),

    export: async (params?: RateExportParams) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.rate.export,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    create: (data: CreateRatePayload) =>
      apiClient.post<ApiResponse<unknown>>(API_ENDPOINTS.admin.rate.create, data),

    getById: (id: string) =>
      apiClient.get<ApiResponse<RateDetailsData>>(API_ENDPOINTS.admin.rate.getById(id)),

    update: (id: string, data: CreateRatePayload) =>
      apiClient.put<ApiResponse<unknown>>(API_ENDPOINTS.admin.rate.update(id), data),

    approve: (id: string, data: { notes: string }) =>
      apiClient.post<ApiResponse<unknown>>(API_ENDPOINTS.admin.rate.approve(id), data),

    reject: (id: string, data: { reason: string }) =>
      apiClient.post<ApiResponse<unknown>>(API_ENDPOINTS.admin.rate.reject(id), data),

    deactivate: (id: string) =>
      apiClient.patch<ApiResponse<unknown>>(API_ENDPOINTS.admin.rate.deactivate(id)),

    getStats: () =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.rate.stats),
  },

  // ==================== Outlet ====================
  outlet: {
    pickupStations: {
      list: (params?: PickupStationListParams) =>
        apiClient.get<ApiResponse<PickupStationListItemData[]>>(
          API_ENDPOINTS.admin.outlet.pickupStations.list,
          { params }
        ),
      getById: (id: string) =>
        apiClient.get<ApiResponse<PickupStationDetailsData>>(
          API_ENDPOINTS.admin.outlet.pickupStations.getById(id)
        ),
      create: (data: CreatePickupStationPayload) =>
        apiClient.post<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.outlet.pickupStations.create,
          data
        ),
      update: (id: string, data: UpdatePickupStationPayload) =>
        apiClient.put<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.outlet.pickupStations.update(id),
          data
        ),
      delete: (id: string) =>
        apiClient.delete<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.outlet.pickupStations.delete(id)
        ),
      export: async (params?: PickupStationListParams) => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.outlet.pickupStations.export,
          { params }
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },
      requests: (id: string, params?: PickupStationRequestListParams) =>
        apiClient.get<ApiResponse<PickupStationRequestListItemData[]>>(
          API_ENDPOINTS.admin.outlet.pickupStations.requests(id),
          { params }
        ),
      requestsExport: async (id: string, params?: PickupStationRequestListParams) => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.outlet.pickupStations.requestsExport(id),
          { params }
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },
    },
    states: {
      list: () =>
        apiClient.get<ApiResponse<string[]>>(API_ENDPOINTS.admin.outlet.states),
      cities: (state: string) =>
        apiClient.get<ApiResponse<string[]>>(
          API_ENDPOINTS.admin.outlet.statesCities(state)
        ),
    },
    franchises: {
      list: (params?: FranchiseListParams) =>
        apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.outlet.franchises.list, {
          params,
        }),

      create: (data: CreateFranchisePayload) =>
        apiClient.post<ApiResponse<unknown>>(API_ENDPOINTS.admin.outlet.franchises.create, data),

      export: async (params?: { search?: string; status?: string }) => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.outlet.franchises.export,
          { params }
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      getStats: () =>
        apiClient.get<ApiResponse<FranchiseStatsData>>(API_ENDPOINTS.admin.outlet.franchises.stats),

      getById: (id: string) =>
        apiClient.get<ApiResponse<FranchiseDetailsData>>(API_ENDPOINTS.admin.outlet.franchises.getById(id)),

      update: (id: string, data: UpdateFranchisePayload) =>
        apiClient.put<ApiResponse<unknown>>(API_ENDPOINTS.admin.outlet.franchises.update(id), data),

      updateStatus: (id: string, data: UpdateFranchiseStatusPayload) =>
        apiClient.patch<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.outlet.franchises.updateStatus(id),
          data
        ),

      branches: {
        list: (id: string, params?: BranchListParams) =>
          apiClient.get<ApiResponse<BranchListItemData[]>>(
            API_ENDPOINTS.admin.outlet.franchises.branches(id),
            { params }
          ),
      },
      transactions: {
        list: (id: string, params?: FranchiseTransactionListParams) =>
          apiClient.get<ApiResponse<FranchiseTransactionListItemData[]>>(
            API_ENDPOINTS.admin.outlet.franchises.transactions(id),
            { params }
          ),
      },
    },
    branches: {
      list: (params?: BranchListParams) =>
        apiClient.get<ApiResponse<BranchListItemData[]>>(API_ENDPOINTS.admin.outlet.branches.list, {
          params,
        }),

      getById: (id: string) =>
        apiClient.get<ApiResponse<BranchDetailsData>>(API_ENDPOINTS.admin.outlet.branches.getById(id)),

      create: (data: CreateBranchPayload) =>
        apiClient.post<ApiResponse<unknown>>(API_ENDPOINTS.admin.outlet.branches.create, data),

      update: (id: string, data: CreateBranchPayload) =>
        apiClient.put<ApiResponse<unknown>>(API_ENDPOINTS.admin.outlet.branches.update(id), data),

      updateStatus: (id: string, data: UpdateBranchStatusPayload) =>
        apiClient.patch<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.outlet.branches.updateStatus(id),
          data
        ),

      export: async (params?: { search?: string; isActive?: boolean }) => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.outlet.branches.export,
          { params }
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      getStats: () =>
        apiClient.get<ApiResponse<BranchStatsData>>(API_ENDPOINTS.admin.outlet.branches.stats),

      agents: {
        list: (id: string, params?: BranchAgentListParams) =>
          apiClient.get<ApiResponse<unknown>>(
            API_ENDPOINTS.admin.outlet.branches.agents.list(id),
            { params }
          ),
        export: async (id: string, params?: BranchAgentExportParams) => {
          const response = await apiClient.get<Blob | string>(
            API_ENDPOINTS.admin.outlet.branches.agents.export(id),
            { params }
          );

          if (response instanceof Blob) {
            return response;
          }

          return new Blob([response], { type: "text/csv;charset=utf-8;" });
        },
      },

      transactions: {
        list: (id: string, params?: BranchTransactionListParams) =>
          apiClient.get<ApiResponse<unknown>>(
            API_ENDPOINTS.admin.outlet.branches.transactions.list(id),
            { params }
          ),
        export: async (id: string, params?: BranchTransactionExportParams) => {
          const response = await apiClient.get<Blob | string>(
            API_ENDPOINTS.admin.outlet.branches.transactions.export(id),
            { params }
          );

          if (response instanceof Blob) {
            return response;
          }

          return new Blob([response], { type: "text/csv;charset=utf-8;" });
        },
      },
    },
  },

  // ==================== Management ====================
  management: {
    lookups: (query: LookupQuery) =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.management.lookups, {
        params: { query },
      }),

    profile: () =>
      apiClient.get<ApiResponse<AdminProfileData | null>>("/api/admin/management/profile"),

    modules: {
      list: () =>
        apiClient.get<ApiResponse<ManagementModulesResponseData>>(
          API_ENDPOINTS.admin.management.modules
        ),
    },

    users: {
      getAll: () =>
        apiClient.get<ApiResponse<ManagementAdminUserItem[]>>(
          API_ENDPOINTS.admin.management.users.all
        ),

      list: (params?: { page?: number; limit?: number; search?: string }) =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.users.list,
          { params }
        ),

      export: async () => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.management.users.export
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      create: (data: CreateAdminUserPayload) =>
        apiClient.post<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.users.create,
          data
        ),

      update: (id: string, data: UpdateAdminUserPayload) =>
        apiClient.patch<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.users.update(id),
          data
        ),

      updateStatus: (id: string, data: UpdateAdminUserStatusPayload) =>
        apiClient.patch<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.users.updateStatus(id),
          data
        ),

      getById: (id: string) =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.users.getById(id)
        ),

      getActivities: (
        id: string,
        params?: {
          page?: number;
          limit?: number;
          search?: string;
          module?: string;
          status?: string;
          dateFrom?: string;
          dateTo?: string;
        }
      ) =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.users.activities(id),
          { params }
        ),

      exportActivities: async (id: string) => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.management.users.activitiesExport(id)
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      getStats: () =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.users.stats
        ),
    },

    roles: {
      export: async () => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.management.roles.export
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      create: (data: CreateRolePayload) =>
        apiClient.post<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.roles.create,
          data
        ),

      update: (id: string, data: CreateRolePayload) =>
        apiClient.put<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.roles.update(id),
          data
        ),

      updateStatus: (id: string, data: UpdateRoleStatusPayload) =>
        apiClient.patch<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.roles.updateStatus(id),
          data
        ),

      list: (params?: { page?: number; limit?: number; search?: string; isActive?: boolean }) =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.roles.list,
          { params }
        ),

      getById: (id: string) =>
        apiClient.get<ApiResponse<AdminRoleDetails>>(
          API_ENDPOINTS.admin.management.roles.getById(id)
        ),

      delete: (id: string) =>
        apiClient.delete<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.roles.delete(id)
        ),

      getStats: () =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.roles.stats
        ),
    },

    departments: {
      export: async () => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.management.departments.export
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      create: (data: CreateDepartmentPayload) =>
        apiClient.post<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.departments.create,
          data
        ),

      update: (id: string, data: CreateDepartmentPayload) =>
        apiClient.put<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.departments.update(id),
          data
        ),

      updateStatus: (id: string, data: UpdateDepartmentStatusPayload) =>
        apiClient.patch<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.departments.updateStatus(id),
          data
        ),

      delete: (id: string) =>
        apiClient.delete<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.departments.delete(id)
        ),

      list: (params?: { page?: number; limit?: number; search?: string }) =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.departments.list,
          { params }
        ),

      getStats: () =>
        apiClient.get<ApiResponse<unknown>>(
          API_ENDPOINTS.admin.management.departments.stats
        ),
    },
  },

  // ==================== Transactions ====================
  transactions: {
    list: (params?: AdminTransactionListParams) =>
      apiClient.get<ApiResponse<unknown>>(API_ENDPOINTS.admin.transactions.list, {
        params,
      }),

    export: async (params?: AdminTransactionListParams) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.transactions.export,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getStats: () =>
      apiClient.get<ApiResponse<AdminTransactionStatsData>>(
        API_ENDPOINTS.admin.transactions.stats
      ),

    getUnsettledBalance: () =>
      apiClient.get<ApiResponse<AdminUnsettledBalanceData>>(
        API_ENDPOINTS.admin.transactions.unsettledBalance
      ),

    getById: (id: string) =>
      apiClient.get<ApiResponse<AdminTransactionDetailsData>>(
        API_ENDPOINTS.admin.transactions.getById(id)
      ),

    review: (id: string, data: { notes?: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.review(id),
        data
      ),

    approve: (id: string, data?: { notes?: string; sessionId?: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.approve(id),
        data
      ),

    approveDisbursement: (id: string, data?: { notes?: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.approveDisbursement(id),
        data
      ),

    requestTransactionInfo: (
      id: string,
      data: { notes: string; fields: string[] }
    ) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.requestTransactionInfo(id),
        data
      ),

    approveDocument: (id: string, documentId: string, data: { notes: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.approveDocument(id, documentId),
        data
      ),

    requestDocumentInfo: (id: string, documentId: string, data: { comment: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.requestDocumentInfo(id, documentId),
        data
      ),

    rejectDocument: (
      id: string,
      documentId: string,
      data: { reason: string; notes: string }
    ) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.rejectDocument(id, documentId),
        data
      ),

    reject: (id: string, data: { reason: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.reject(id),
        data
      ),

    rejectDisbursement: (id: string, data: { reason: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.rejectDisbursement(id),
        data
      ),

    refund: (id: string, data: { reason: string; notes: string, walletId: string, entryId: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.refund(id),
        data
      ),

    settle: (id: string) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.settle(id)
      ),

    initiateDisbursement: (id: string) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.initiateDisbursement(id),
        {}
      ),

    confirmDisbursement: (id: string, data: { sessionId: string }) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.transactions.confirmDisbursement(id),
        data
      ),

    downloadReceipt: async (transactionId: string): Promise<ApiDownloadResponse> => {
      const response = await apiClient.post<Response>(
        API_ENDPOINTS.admin.transactions.downloadReceipt(transactionId),
        undefined,
        { returnRawResponse: true }
      );

      const contentDisposition = response.headers.get("content-disposition");
      const filename =
        extractFilenameFromContentDisposition(contentDisposition) ?? undefined;
      const blob = await response.blob();

      return { blob, filename, contentDisposition: contentDisposition ?? undefined };
    },
  },

  // ==================== Reports ====================
  reports: {
    modules: () =>
      apiClient.get<ApiResponse<ReportModuleItem[]>>(
        API_ENDPOINTS.admin.reports.modules
      ),

    generate: async (data: GenerateReportPayload): Promise<GeneratedReportFile> => {
      const response = await apiClient.post<Response>(
        API_ENDPOINTS.admin.reports.generate,
        data,
        { returnRawResponse: true }
      );

      const contentDisposition = response.headers.get("content-disposition");
      const fileName = extractFilenameFromContentDisposition(contentDisposition);
      const blob = await response.blob();

      return { blob, fileName };
    },
  },

  // ==================== Wallet ====================
  wallet: {
    list: (params?: AdminWalletListParams) =>
      apiClient.get<ApiResponse<AdminWalletListItem[]>>(
        API_ENDPOINTS.admin.wallet.list,
        { params }
      ),

    export: async (params?: Omit<AdminWalletListParams, "page" | "limit">) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.wallet.export,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getById: (id: string) =>
      apiClient.get<ApiResponse<AdminWalletDetail>>(
        API_ENDPOINTS.admin.wallet.getById(id)
      ),

    ledger: (id: string, params?: AdminWalletLedgerParams) =>
      apiClient.get<ApiResponse<AdminWalletLedgerEntry[]>>(
        API_ENDPOINTS.admin.wallet.ledger(id),
        { params }
      ),

    ledgerExport: async (
      id: string,
      params?: Omit<AdminWalletLedgerParams, "page" | "limit">
    ) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.wallet.ledgerExport(id),
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getLedgerEntry: (walletId: string, entryId: string) =>
      apiClient.get<ApiResponse<AdminLedgerEntryDetail>>(
        API_ENDPOINTS.admin.wallet.ledgerEntry(walletId, entryId)
      ),

    getLedgerNotes: (
      walletId: string,
      entryId: string,
      params?: AdminLedgerNotesParams
    ) =>
      apiClient.get<ApiResponse<AdminLedgerEntryNote[]>>(
        API_ENDPOINTS.admin.wallet.ledgerEntryNotes(walletId, entryId),
        { params }
      ),

    addLedgerNote: (
      walletId: string,
      entryId: string,
      body: { note: string }
    ) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.wallet.ledgerEntryNotes(walletId, entryId),
        body
      ),

    getLedgerAuditLogs: (
      walletId: string,
      entryId: string,
      params?: AdminLedgerAuditLogsParams
    ) =>
      apiClient.get<ApiResponse<AdminLedgerAuditLog[]>>(
        API_ENDPOINTS.admin.wallet.ledgerEntryAuditLogs(walletId, entryId),
        { params }
      ),

    linkTransaction: (
      walletId: string,
      entryId: string,
      body: { transactionId: string; reason?: string }
    ) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.wallet.ledgerLinkTransaction(walletId, entryId),
        body
      ),

    unlinkTransaction: (walletId: string, entryId: string) =>
      apiClient.delete<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.wallet.ledgerLinkTransaction(walletId, entryId)
      ),

    flagEntry: (
      walletId: string,
      entryId: string,
      body: { reason: string }
    ) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.wallet.ledgerFlag(walletId, entryId),
        body
      ),

    refundEntry: (walletId: string, entryId: string) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.wallet.ledgerRefund(walletId, entryId),
        {}
      ),

    disburseEntry: (walletId: string, entryId: string) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.wallet.ledgerDisburse(walletId, entryId),
        {}
      ),
  },

  // ==================== Settlement ====================
  settlement: {
    getStats: () =>
      apiClient.get<ApiResponse<SettlementDashboardStats>>(
        API_ENDPOINTS.admin.settlement.stats
      ),

    listDiscrepancies: (params?: { page?: number; limit?: number }) =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.settlement.discrepancies,
        { params }
      ),

    listPendingReconciliations: (params?: { page?: number; limit?: number }) =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.settlement.pendingReconciliations,
        { params }
      ),

    listEscrowAccounts: () =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.settlement.escrowAccounts
      ),

    listFundingTransactions: (params?: {
      page?: number;
      limit?: number;
      status?: string;
    }) =>
      apiClient.get<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.settlement.fundingTransactions,
        { params }
      ),
  },

  // ==================== FX Inventory ====================
  fxInventory: {
    getStats: () =>
      apiClient.get<ApiResponse<FxInventoryStats>>(
        API_ENDPOINTS.admin.fxInventory.stats
      ),

    listLodgments: (params?: FxInventoryLodgmentsListParams) =>
      apiClient.get<ApiResponse<FxInventoryLodgmentListItem[]>>(
        API_ENDPOINTS.admin.fxInventory.lodgments,
        { params }
      ),

    exportLodgments: async (params?: FxInventoryLodgmentsListParams) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.fxInventory.lodgmentsExport,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getLodgment: (id: string) =>
      apiClient.get<ApiResponse<FxInventoryLodgmentDetail>>(
        API_ENDPOINTS.admin.fxInventory.lodgmentById(id)
      ),

    confirmLodgment: (id: string, body: ConfirmFxInventoryLodgmentPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.fxInventory.confirmLodgment(id),
        body
      ),

    rejectLodgment: (id: string, body: RejectFxInventoryLodgmentPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.fxInventory.rejectLodgment(id),
        body
      ),

    listDisbursements: (params?: FxInventoryDisbursementsListParams) =>
      apiClient.get<ApiResponse<FxInventoryDisbursementListItem[]>>(
        API_ENDPOINTS.admin.fxInventory.disbursements,
        { params }
      ),

    exportDisbursements: async (params?: FxInventoryDisbursementsListParams) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.fxInventory.disbursementsExport,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    createDisbursement: (body: CreateFxInventoryDisbursementPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.fxInventory.disbursements,
        body
      ),

    getDisbursementApproval: (id: string) =>
      apiClient.get<ApiResponse<FxInventoryDisbursementApprovalDetail>>(
        API_ENDPOINTS.admin.fxInventory.disbursementApproval(id)
      ),

    approveDisbursement: (id: string, body: ApproveFxInventoryDisbursementPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.fxInventory.approveDisbursement(id),
        body
      ),

    rejectDisbursement: (id: string, body: RejectFxInventoryDisbursementPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.fxInventory.rejectDisbursement(id),
        body
      ),

    listAgents: (params?: FxInventoryAgentsListParams) =>
      apiClient.get<ApiResponse<FxInventoryAgentListItem[]>>(
        API_ENDPOINTS.admin.fxInventory.agents,
        { params }
      ),

    exportAgents: async (params?: FxInventoryAgentsListParams) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.fxInventory.agentsExport,
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getSummary: (params?: FxInventorySummaryParams) =>
      apiClient.get<ApiResponse<FxInventorySummary>>(
        API_ENDPOINTS.admin.fxInventory.summary,
        { params }
      ),

    getAgentOverview: (agentId: string, params?: FxInventoryAgentOverviewParams) =>
      apiClient.get<ApiResponse<FxInventoryAgentOverview>>(
        API_ENDPOINTS.admin.fxInventory.agentOverview(agentId),
        { params }
      ),

    getAgentInventoryPosition: (
      agentId: string,
      params?: FxInventoryAgentPositionParams
    ) =>
      apiClient.get<ApiResponse<FxInventoryAgentPosition>>(
        API_ENDPOINTS.admin.fxInventory.agentInventoryPosition(agentId),
        { params }
      ),

    exportAgentInventoryPosition: async (
      agentId: string,
      params?: FxInventoryAgentPositionParams
    ) => {
      const response = await apiClient.get<Blob | string>(
        API_ENDPOINTS.admin.fxInventory.agentInventoryPositionExport(agentId),
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    recordPhysicalCount: (agentId: string, body: RecordFxInventoryPhysicalCountPayload) =>
      apiClient.post<ApiResponse<unknown>>(
        API_ENDPOINTS.admin.fxInventory.agentPhysicalCount(agentId),
        body
      ),
  },

  // ==================== Regulatory ====================
  regulatory: {
    compliance: {
      dashboard: () =>
        apiClient.get<ApiResponse<AdminComplianceDashboardData>>(
          API_ENDPOINTS.admin.regulatory.compliance.dashboard
        ),

      list: (params?: AdminComplianceReportsListParams) =>
        apiClient.get<ApiResponse<AdminComplianceReportListItem[]>>(
          API_ENDPOINTS.admin.regulatory.compliance.reports,
          { params }
        ),

      getById: (id: string) =>
        apiClient.get<ApiResponse<AdminComplianceReportDetailsData>>(
          API_ENDPOINTS.admin.regulatory.compliance.reportById(id)
        ),

      export: async (params?: AdminComplianceReportsExportParams) => {
        const response = await apiClient.post<Blob | string>(
          API_ENDPOINTS.admin.regulatory.compliance.reportsExport,
          params ?? {}
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },
    },
    logs: {
      audit: {
        list: (params?: AdminRegulatoryAuditLogsListParams) =>
          apiClient.get<ApiResponse<AdminRegulatoryAuditLogListItem[]>>(
            API_ENDPOINTS.admin.regulatory.logs.audit,
            { params }
          ),
        export: async (params?: AdminRegulatoryAuditLogsListParams) => {
          const response = await apiClient.get<Blob | string>(
            API_ENDPOINTS.admin.regulatory.logs.auditExport,
            { params }
          );

          if (response instanceof Blob) {
            return response;
          }

          return new Blob([response], { type: "text/csv;charset=utf-8;" });
        },
        getById: (id: string) =>
          apiClient.get<ApiResponse<AdminRegulatoryAuditLogDetailsData>>(
            API_ENDPOINTS.admin.regulatory.logs.auditById(id)
          ),
      },
      regulatory: {
        list: (params?: AdminRegulatoryLogsListParams) =>
          apiClient.get<ApiResponse<AdminRegulatoryLogListItem[]>>(
            API_ENDPOINTS.admin.regulatory.logs.regulatory,
            { params }
          ),
        export: async (params?: AdminRegulatoryLogsListParams) => {
          const response = await apiClient.get<Blob | string>(
            API_ENDPOINTS.admin.regulatory.logs.regulatoryExport,
            { params }
          );

          if (response instanceof Blob) {
            return response;
          }

          return new Blob([response], { type: "text/csv;charset=utf-8;" });
        },
        getById: (id: string) =>
          apiClient.get<ApiResponse<AdminRegulatoryLogDetailsData>>(
            API_ENDPOINTS.admin.regulatory.logs.regulatoryById(id)
          ),
      },
    },
    trms: {
      list: (params?: AdminTrmsSubmissionsListParams) =>
        apiClient.get<ApiResponse<AdminTrmsSubmissionListItem[]>>(
          API_ENDPOINTS.admin.regulatory.trms.list,
          { params }
        ),

      export: async (params?: {
        search?: string;
        status?: "" | "BUSY" | "AWAITING_VERIFICATION" | "APPROVED" | "REJECTED";
      }) => {
        const response = await apiClient.post<Blob | string>(
          API_ENDPOINTS.admin.regulatory.trms.export,
          params ?? {}
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      getByTransactionId: (transactionId: string) =>
        apiClient.get<ApiResponse<AdminTrmsSubmissionDetailsData>>(
          API_ENDPOINTS.admin.regulatory.trms.details(transactionId)
        ),

      stats: () =>
        apiClient.get<ApiResponse<AdminTrmsDashboardData>>(
          API_ENDPOINTS.admin.regulatory.trms.stats
        ),
    },
    cbnFn: {
      list: (params?: AdminCbnFnReportListParams) =>
        apiClient.get<ApiResponse<AdminCbnFnReportListItem[]>>(
          API_ENDPOINTS.admin.regulatory.cbnFn.reports,
          { params }
        ),

      export: async (params?: AdminCbnFnReportListParams) => {
        const response = await apiClient.get<Blob | string>(
          API_ENDPOINTS.admin.regulatory.cbnFn.reportsExport,
          { params }
        );

        if (response instanceof Blob) {
          return response;
        }

        return new Blob([response], { type: "text/csv;charset=utf-8;" });
      },

      getById: (id: string) =>
        apiClient.get<ApiResponse<AdminCbnFnReportDetailsData>>(
          API_ENDPOINTS.admin.regulatory.cbnFn.reportById(id)
        ),
      stats: () =>
        apiClient.get<ApiResponse<AdminCbnFnStatsData>>(
          API_ENDPOINTS.admin.regulatory.cbnFn.stats
        ),
    },
  },

  // ==================== Workflow ====================
  workflow: {
    getStats: () =>
      apiClient.get<ApiResponse<WorkflowStatsData>>("/api/admin/workflow/stats"),

    listActions: (params?: AdminWorkflowActionsListParams) =>
      apiClient.get<ApiResponse<AdminWorkflowActionListItem[]>>(
        "/api/admin/workflow/actions",
        { params }
      ),

    exportActions: async (params?: AdminWorkflowActionsListParams) => {
      const response = await apiClient.get<Blob | string>(
        "/api/admin/workflow/actions/export",
        { params }
      );

      if (response instanceof Blob) {
        return response;
      }

      return new Blob([response], { type: "text/csv;charset=utf-8;" });
    },

    getManagementStats: () =>
      apiClient.get<ApiResponse<WorkflowManagementStatsData>>(
        "/api/admin/workflow/management/stats"
      ),

    listManagement: (params?: AdminWorkflowManagementListParams) =>
      apiClient.get<ApiResponse<AdminWorkflowManagementListItem[]>>(
        "/api/admin/workflow/management/list",
        { params }
      ),

    getTemplateById: (id: string) =>
      apiClient.get<ApiResponse<WorkflowTemplateDetailsData>>(
        `/api/admin/workflow/templates/${id}`
      ),

    createTemplate: (data: WorkflowTemplateUpdatePayload) =>
      apiClient.post<ApiResponse<unknown>>(
        "/api/admin/workflow/templates",
        data
      ),

    updateTemplate: (id: string, data: WorkflowTemplateUpdatePayload) =>
      apiClient.patch<ApiResponse<unknown>>(
        `/api/admin/workflow/templates/${id}`,
        data
      ),

    activateTemplate: (id: string) =>
      apiClient.post<ApiResponse<unknown>>(
        `/api/admin/workflow/templates/${id}/activate`
      ),

    deactivateTemplate: (id: string) =>
      apiClient.post<ApiResponse<unknown>>(
        `/api/admin/workflow/templates/${id}/deactivate`
      ),
  },
};
