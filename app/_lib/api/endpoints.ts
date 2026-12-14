/**
 * API Endpoints - Centralized endpoint definitions
 * Based on Swagger/OpenAPI documentation
 */

export const API_ENDPOINTS = {
  // Auth
  auth: {
    signup: "/api/auth/signup",
    login: "/api/auth/login",
    logout: "/api/auth/logout",
    refresh: "/api/auth/refresh",
    profile: "/api/auth/profile",
    health: "/api/auth/health",
    
    // Nigerian signup flow
    nigerian: {
      /** @deprecated Consent Hub — use igreeInitiate. */
      verifyBvn: "/api/auth/signup/nigerian/verify-bvn",
      igreeInitiate: "/api/auth/signup/nigerian/igree/initiate",
      igreeRetrieve: "/api/auth/signup/nigerian/igree/retrieve",
      sendOtp: "/api/auth/signup/nigerian/send-otp",
      resendOtp: "/api/auth/signup/nigerian/resend-otp",
      validateOtp: "/api/auth/signup/nigerian/validate-otp",
      createAccount: "/api/auth/signup/nigerian/create-account",
    },

    nibss: {
      igreeCallback: "/api/auth/nibss/igree/callback",
    },
    
    // Tourist signup flow
    tourist: {
      verifyPassport: "/api/auth/signup/tourist/verify-passport",
      sendOtp: "/api/auth/signup/tourist/send-otp",
      resendOtp: "/api/auth/signup/tourist/resend-otp",
      validateOtp: "/api/auth/signup/tourist/validate-otp",
      createAccount: "/api/auth/signup/tourist/create-account",
    },
    
    // OTP
    otp: {
      send: "/api/auth/otp/send",
      validate: "/api/auth/otp/validate",
    },
    
    // KYC
    kyc: {
      verify: "/api/auth/kyc/verify",
      passport: {
        upload: "/api/auth/kyc/passport/upload",
        status: "/api/auth/kyc/passport/status",
      },
    },
    
    // Password reset flow
    forgotPassword: "/api/auth/forgot-password",
    verifyResetOtp: "/api/auth/verify-reset-otp",
    resetPassword: "/api/auth/reset-password",

    // Agent auth flow
    agent: {
      login: "/api/auth/agent/login",
      verifyLogin: "/api/auth/agent/verify-login",
      createPassword: "/api/auth/agent/create-password",
    },
  },
  
  // Transactions
  transactions: {
    list: "/api/transactions",
    create: "/api/transactions",
    getById: (id: string) => `/api/transactions/${id}`,
    update: (id: string) => `/api/transactions/${id}`,
    uploadDocuments: (id: string) => `/api/transactions/${id}/documents`,
    checkLimits: "/api/transactions/limits/check",
    health: "/api/transactions/health",
  },
  
  // Payments
  payments: {
    initialize: "/api/payments/initialize",
    callback: "/api/payments/callback",
    history: "/api/payments/history",
    status: (transactionId: string) => `/api/payments/status/${transactionId}`,
    exchangeRate: "/api/payments/exchange-rate",
    exchangeRateCreate: "/api/payments/exchange-rate/create",
    deposit: {
      initiate: "/api/payments/deposit/initiate",
      confirm: "/api/payments/deposit/confirm",
    },
    settlement: (transactionId: string) => `/api/payments/settlement/${transactionId}`,
    health: "/api/payments/health",
  },

  // Simulate payments (dev/staging only)
  simulate: {
    payments: {
      exact: "/api/simulate/payments/exact",
      overpayment: "/api/simulate/payments/overpayment",
      split: "/api/simulate/payments/split",
      verify: (transactionId: string) =>
        `/api/simulate/payments/verify/${transactionId}`,
    },
  },
  
  // Admin (if needed)
  admin: {
    auth: {
      login: "/api/admin/auth/login",
      verifyLogin: "/api/admin/auth/verify-login",
      forgotPassword: "/api/admin/auth/forgot-password",
      resetPassword: "/api/admin/auth/reset-password",
      password: {
        verifyOld: "/api/admin/auth/password/verify-old",
        change: "/api/admin/auth/password/change",
      },
      logout: "/api/admin/auth/logout",
      otp: {
        validate: "/api/admin/auth/otp/validate",
      },
    },
    dashboard: "/api/admin/dashboard",
    pendingApprovals: "/api/admin/pending-approvals",
    notifications: {
      all: "/api/admin/notifications",
      unread: "/api/admin/notifications/unread",
      unreadCount: "/api/admin/notifications/unread-count",
      markRead: (id: string) => `/api/admin/notifications/${id}/read`,
    },
    auditTrail: "/api/admin/audit/trail",
    auditTrailExport: "/api/admin/audit/trail/export",
    agent: {
      all: "/api/admin/agent/all",
      list: "/api/admin/agent",
      export: "/api/admin/agent/export",
      stats: "/api/admin/agent/stats",
      getById: (id: string) => `/api/admin/agent/${id}`,
      updateStatus: (id: string) => `/api/admin/agent/${id}/status`,
      transactions: (id: string) => `/api/admin/agent/${id}/transactions`,
      transactionsExport: (id: string) =>
        `/api/admin/agent/${id}/transactions/export`,
      getTransactionById: (id: string, transactionId: string) =>
        `/api/admin/agent/${id}/transactions/${transactionId}`,
      downloadTransactionReceipt: (id: string, transactionId: string) =>
        `/api/admin/agent/${id}/transactions/${transactionId}/receipt/download`,
    },
    customers: {
      list: "/api/admin/customers",
      all: "/api/admin/customers/all",
      export: "/api/admin/customers/export",
      counts: "/api/admin/customers/counts",
      getById: (userId: string) => `/api/admin/customers/${userId}`,
      deactivate: (userId: string) => `/api/admin/customers/${userId}/deactivate`,
      toggleStatus: (userId: string) => `/api/admin/customers/${userId}/status`,
      unlock: (userId: string) => `/api/admin/customers/${userId}/unlock`,
      transactions: (userId: string) => `/api/admin/customers/${userId}/transactions`,
      transactionsExport: (userId: string) =>
        `/api/admin/customers/${userId}/transactions/export`,
      flags: {
        list: (userId: string) => `/api/admin/customers/${userId}/flags`,
        create: (userId: string) => `/api/admin/customers/${userId}/flags`,
        all: "/api/admin/customers/flags/all",
        updateStatus: (flagId: string) => `/api/admin/customers/flags/${flagId}/status`,
      },
    },
    tickets: {
      list: "/api/admin/tickets",
      export: "/api/admin/tickets/export",
      create: "/api/admin/tickets",
      update: (id: string) => `/api/admin/tickets/${id}`,
      assign: (id: string) => `/api/admin/tickets/${id}/assign`,
      comments: (id: string) => `/api/admin/tickets/${id}/comments`,
      statuses: "/api/admin/tickets/statuses",
      stats: "/api/admin/tickets/stats",
      caseTypes: "/api/admin/tickets/case-types",
      getById: (id: string) => `/api/admin/tickets/${id}`,
      updateStatus: (id: string) => `/api/admin/tickets/${id}/status`,
    },
    rate: {
      list: "/api/admin/rate",
      export: "/api/admin/rate/export",
      create: "/api/admin/rate",
      getById: (id: string) => `/api/admin/rate/${id}`,
      update: (id: string) => `/api/admin/rate/${id}`,
      stats: "/api/admin/rate/stats",
      approve: (id: string) => `/api/admin/rate/${id}/approve`,
      reject: (id: string) => `/api/admin/rate/${id}/reject`,
      deactivate: (id: string) => `/api/admin/rate/${id}/deactivate`,
    },
    outlet: {
      pickupStations: {
        list: "/api/admin/outlet/pickup-stations",
        export: "/api/admin/outlet/pickup-stations/export",
        create: "/api/admin/outlet/pickup-stations",
        getById: (id: string) => `/api/admin/outlet/pickup-stations/${id}`,
        update: (id: string) => `/api/admin/outlet/pickup-stations/${id}`,
        delete: (id: string) => `/api/admin/outlet/pickup-stations/${id}`,
        requests: (id: string) => `/api/admin/outlet/pickup-stations/${id}/requests`,
        requestsExport: (id: string) =>
          `/api/admin/outlet/pickup-stations/${id}/requests/export`,
      },
      franchises: {
        list: "/api/admin/outlet/franchises",
        create: "/api/admin/outlet/franchises",
        export: "/api/admin/outlet/franchises/export",
        stats: "/api/admin/outlet/franchises/stats",
        getById: (id: string) => `/api/admin/outlet/franchises/${id}`,
        update: (id: string) => `/api/admin/outlet/franchises/${id}`,
        updateStatus: (id: string) => `/api/admin/outlet/franchises/${id}/status`,
        branches: (id: string) => `/api/admin/outlet/franchises/${id}/branches`,
        branchesExport: (id: string) => `/api/admin/outlet/franchises/${id}/branches/export`,
        transactions: (id: string) => `/api/admin/outlet/franchises/${id}/transactions`,
      },
      branches: {
        create: "/api/admin/outlet/branches",
        list: "/api/admin/outlet/branches",
        export: "/api/admin/outlet/branches/export",
        stats: "/api/admin/outlet/branches/stats",
        getById: (id: string) => `/api/admin/outlet/branches/${id}`,
        update: (id: string) => `/api/admin/outlet/branches/${id}`,
        updateStatus: (id: string) => `/api/admin/outlet/branches/${id}/status`,
        agents: {
          list: (id: string) => `/api/admin/outlet/branches/${id}/agents`,
          export: (id: string) => `/api/admin/outlet/branches/${id}/agents/export`,
        },
        transactions: {
          list: (id: string) => `/api/admin/outlet/branches/${id}/transactions`,
          export: (id: string) => `/api/admin/outlet/branches/${id}/transactions/export`,
        },
      },
      states: "/api/admin/outlet/states",
      statesCities: (state: string) =>
        `/api/admin/outlet/states/${encodeURIComponent(state)}/cities`,
    },
    transactions: {
      list: "/api/admin/transactions",
      export: "/api/admin/transactions/export",
      stats: "/api/admin/transactions/stats",
      getById: (id: string) => `/api/admin/transactions/${id}`,
      review: (id: string) => `/api/admin/transactions/${id}/review`,
      approve: (id: string) => `/api/admin/transactions/${id}/approve`,
      approveDisbursement: (id: string) =>
        `/api/admin/transactions/${id}/approve-disbursement`,
      requestTransactionInfo: (id: string) =>
        `/api/admin/transactions/${id}/request-info`,
      approveDocument: (id: string, documentId: string) =>
        `/api/admin/transactions/${id}/documents/${documentId}/approve`,
      requestDocumentInfo: (id: string, documentId: string) =>
        `/api/admin/transactions/${id}/documents/${documentId}/request-info`,
      rejectDocument: (id: string, documentId: string) =>
        `/api/admin/transactions/${id}/documents/${documentId}/reject`,
      reject: (id: string) => `/api/admin/transactions/${id}/reject`,
      rejectDisbursement: (id: string) =>
        `/api/admin/transactions/${id}/reject-disbursement`,
      refund: (id: string) => `/api/admin/transactions/${id}/refund`,
      settle: (id: string) => `/api/admin/transactions/${id}/settle`,
      initiateDisbursement: (id: string) =>
        `/api/admin/transactions/${id}/initiate-disbursement`,
      confirmDisbursement: (id: string) =>
        `/api/admin/transactions/${id}/confirm-disbursement`,
      downloadReceipt: (transactionId: string) =>
        `/api/admin/transactions/download/${transactionId}/receipt`,
      unsettledBalance: "/api/admin/transactions/unsettled-balance",
    },
    wallet: {
      list: "/api/admin/wallet",
      export: "/api/admin/wallet/export",
      getById: (id: string) => `/api/admin/wallet/${id}`,
      ledger: (id: string) => `/api/admin/wallet/${id}/ledger`,
      ledgerExport: (id: string) => `/api/admin/wallet/${id}/ledger/export`,
      ledgerEntry: (walletId: string, entryId: string) =>
        `/api/admin/wallet/${walletId}/ledger/${entryId}`,
      ledgerEntryNotes: (walletId: string, entryId: string) =>
        `/api/admin/wallet/${walletId}/ledger/${entryId}/notes`,
      ledgerEntryAuditLogs: (walletId: string, entryId: string) =>
        `/api/admin/wallet/${walletId}/ledger/${entryId}/audit-logs`,
      ledgerLinkTransaction: (walletId: string, entryId: string) =>
        `/api/admin/wallet/${walletId}/ledger/${entryId}/link-transaction`,
      ledgerFlag: (walletId: string, entryId: string) =>
        `/api/admin/wallet/${walletId}/ledger/${entryId}/flag`,
      ledgerRefund: (walletId: string, entryId: string) =>
        `/api/admin/wallet/${walletId}/ledger/${entryId}/refund`,
      ledgerDisburse: (walletId: string, entryId: string) =>
        `/api/admin/wallet/${walletId}/ledger/${entryId}/disburse`,
    },
    reports: {
      modules: "/api/admin/reports/modules",
      generate: "/api/admin/reports/generate",
    },
    settlement: {
      stats: "/api/admin/settlement/stats",
      discrepancies: "/api/admin/settlement/discrepancies",
      pendingReconciliations: "/api/admin/settlement/pending-reconciliations",
      escrowAccounts: "/api/admin/settlement/escrow-accounts",
      fundingTransactions: "/api/admin/settlement",
    },
    fxInventory: {
      stats: "/api/admin/fx-inventory/stats",
      summary: "/api/admin/fx-inventory/summary",
      lodgments: "/api/admin/fx-inventory/lodgments",
      lodgmentsExport: "/api/admin/fx-inventory/lodgments/export",
      lodgmentById: (id: string) => `/api/admin/fx-inventory/lodgments/${id}`,
      confirmLodgment: (id: string) => `/api/admin/fx-inventory/lodgments/${id}/confirm`,
      rejectLodgment: (id: string) => `/api/admin/fx-inventory/lodgments/${id}/reject`,
      disbursements: "/api/admin/fx-inventory/disbursements",
      disbursementsExport: "/api/admin/fx-inventory/disbursements/export",
      disbursementApproval: (id: string) =>
        `/api/admin/fx-inventory/disbursements/${id}/approval`,
      approveDisbursement: (id: string) =>
        `/api/admin/fx-inventory/disbursements/${id}/approve`,
      rejectDisbursement: (id: string) =>
        `/api/admin/fx-inventory/disbursements/${id}/reject`,
      agents: "/api/admin/fx-inventory/agents",
      agentsExport: "/api/admin/fx-inventory/agents/export",
      agentOverview: (agentId: string) =>
        `/api/admin/fx-inventory/agents/${agentId}/overview`,
      agentInventoryPosition: (agentId: string) =>
        `/api/admin/fx-inventory/agents/${agentId}/inventory-position`,
      agentInventoryPositionExport: (agentId: string) =>
        `/api/admin/fx-inventory/agents/${agentId}/inventory-position/export`,
      agentPhysicalCount: (agentId: string) =>
        `/api/admin/fx-inventory/agents/${agentId}/physical-count`,
    },
    regulatory: {
      compliance: {
        dashboard: "/api/admin/regulatory/compliance/dashboard",
        reports: "/api/admin/regulatory/compliance/reports",
        reportsExport: "/api/admin/regulatory/compliance/reports/export",
        reportById: (id: string) => `/api/admin/regulatory/compliance/reports/${id}`,
      },
      logs: {
        audit: "/api/admin/regulatory/logs/audit",
        auditExport: "/api/admin/regulatory/logs/audit/export",
        auditById: (id: string) => `/api/admin/regulatory/logs/audit/${id}`,
        regulatory: "/api/admin/regulatory/logs/regulatory",
        regulatoryExport: "/api/admin/regulatory/logs/regulatory/export",
        regulatoryById: (id: string) => `/api/admin/regulatory/logs/regulatory/${id}`,
      },
      trms: {
        stats: "/api/admin/regulatory/trms/stats",
        list: "/api/admin/regulatory/trms/list",
        export: "/api/admin/regulatory/trms/export",
        details: (transactionId: string) =>
          `/api/admin/regulatory/trms/details/${transactionId}`,
      },
      cbnFn: {
        stats: "/api/admin/regulatory/cbn-fn/stats",
        reports: "/api/admin/regulatory/cbn-fn/reports",
        reportsExport: "/api/admin/regulatory/cbn-fn/reports/export",
        reportById: (id: string) => `/api/admin/regulatory/cbn-fn/reports/${id}`,
      },
    },
    management: {
      lookups: "/api/admin/management/lookups",
      modules: "/api/admin/management/modules",
      users: {
        list: "/api/admin/management/users",
        all: "/api/admin/management/users/all",
        export: "/api/admin/management/users/export",
        create: "/api/admin/management/add-user",
        stats: "/api/admin/management/users/stats",
        getById: (id: string) => `/api/admin/management/users/${id}`,
        update: (id: string) => `/api/admin/management/users/${id}`,
        updateStatus: (id: string) => `/api/admin/management/users/${id}/status`,
        activities: (id: string) => `/api/admin/management/users/${id}/activities`,
        activitiesExport: (id: string) => `/api/admin/management/users/${id}/activities/export`,
      },
      roles: {
        list: "/api/admin/management/roles",
        export: "/api/admin/management/roles/export",
        create: "/api/admin/management/roles",
        stats: "/api/admin/management/roles/stats",
        getById: (id: string) => `/api/admin/management/roles/${id}`,
        update: (id: string) => `/api/admin/management/roles/${id}`,
        updateStatus: (id: string) => `/api/admin/management/roles/${id}/status`,
        delete: (id: string) => `/api/admin/management/roles/${id}`,
      },
      departments: {
        list: "/api/admin/management/departments",
        export: "/api/admin/management/departments/export",
        create: "/api/admin/management/departments",
        stats: "/api/admin/management/departments/stats",
        update: (id: string) => `/api/admin/management/departments/${id}`,
        updateStatus: (id: string) => `/api/admin/management/departments/${id}/status`,
        delete: (id: string) => `/api/admin/management/departments/${id}`,
      },
    },
  },
} as const;
