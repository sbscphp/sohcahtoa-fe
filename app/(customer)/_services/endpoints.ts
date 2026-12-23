export const API_ENDPOINTS = {
  auth: {
    signup: "/api/auth/signup",
    login: "/api/auth/login",
    logout: "/api/auth/logout",
    refresh: "/api/auth/refresh",
    profile: "/api/auth/profile",
    health: "/api/auth/health",
    
    forgotPassword: "/api/auth/forgot-password",
    verifyResetOtp: "/api/auth/verify-reset-otp",
    resetPassword: "/api/auth/reset-password",
    changePassword: "/api/auth/change-password",
    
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

    /** NIBSS iGree callback (code/state from cross-origin /igree page). */
    nibss: {
      igreeCallback: "/api/auth/nibss/igree/callback",
    },
    
    tourist: {
      verifyPassport: "/api/auth/signup/tourist/verify-passport",
      sendOtp: "/api/auth/signup/tourist/send-otp",
      resendOtp: "/api/auth/signup/tourist/resend-otp",
      validateOtp: "/api/auth/signup/tourist/validate-otp",
      createAccount: "/api/auth/signup/tourist/create-account",
    },
    
    otp: {
      send: "/api/auth/otp/send",
      validate: "/api/auth/otp/validate",
      changePassword: "/api/auth/otp/change-password",
      verifyChangePassword: "/api/auth/otp/verify-change-password",
      resendChangePassword: "/api/auth/otp/change-password/resend",
    },
    
    kyc: {
      verify: "/api/auth/kyc/verify",
      passport: {
        upload: "/api/auth/kyc/passport/upload",
        status: "/api/auth/kyc/passport/status",
      },
    },
  },
  
  // Transactions
  transactions: {
    list: "/api/customer/transactions",
    create: "/api/customer/transactions",
    overview: "/api/customer/transactions/totals",
    stats: "/api/customer/transactions/stats",
    getById: (id: string) => `/api/customer/transactions/${id}`,
    update: (id: string) => `/api/customer/transactions/${id}`,
    uploadDocuments: (id: string) => `/api/customer/transactions/${id}/documents`,
    checkLimits: "/api/customer/transactions/limits/check",
    health: "/api/customer/transactions/health",
    rates: "/api/customer/transactions/rates",
    calculateRate: "/api/customer/transactions/rates/calculate",
    export: "/api/customer/transactions/export",
    receipt: (id: string) => `/api/customer/transactions/${id}/receipt`,
    virtualAccount: (id: string) => `/api/customer/transactions/${id}/virtual-account`,
    depositInstructions: (id: string) => `/api/customer/transactions/${id}/deposit-instructions`,
    depositStatus: (id: string) => `/api/customer/transactions/${id}/deposit-status`,
    pickupLocationTerminals: "/api/customer/transactions/pickup-locations/terminals",
    pickupLocationStates: "/api/customer/transactions/pickup-locations/states",
    pickupLocationCities: "/api/customer/transactions/pickup-locations/cities",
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
  
  // Notifications
  notifications: {
    list: "/api/notifications",
    unreadCount: "/api/notifications/unread/count",
    markAsRead: (id: string) => `/api/notifications/${id}/read`,
    markAllAsRead: "/api/notifications/read-all",
    preferences: {
      get: "/api/notifications/preferences",
      update: "/api/notifications/preferences",
    },
    devices: {
      list: "/api/notifications/devices",
      register: "/api/notifications/devices",
      unregister: "/api/notifications/devices",
    },
  },
  
  // Documents
  documents: {
    upload: "/api/documents/upload",
    uploadMultiple: "/api/documents/upload/multiple",
    getById: (id: string) => `/api/documents/${id}`,
    delete: (id: string) => `/api/documents/${id}`,
    getByTransaction: (transactionId: string) => `/api/documents/transaction/${transactionId}`,
    list: "/api/documents",
  },

  wallet: {
    balance: "/api/customer/wallet",
    ledger: "/api/customer/wallet/ledger",
  },

  cards: {
    list: "/api/customer/cards",
    getById: (cardId: string) => `/api/customer/cards/${encodeURIComponent(cardId)}`,
    block: (cardId: string) => `/api/customer/cards/${encodeURIComponent(cardId)}/block`,
    unblock: (cardId: string) => `/api/customer/cards/${encodeURIComponent(cardId)}/unblock`,
  },

  bankAccounts: {
    list: "/api/customer/bank-accounts",
    banks: "/api/customer/bank-accounts/banks",
    lookup: "/api/customer/bank-accounts/lookup",
    create: "/api/customer/bank-accounts",
    setDefault: (bankAccountId: string) =>
      `/api/customer/bank-accounts/${bankAccountId}/default`,
    remove: (bankAccountId: string) => `/api/customer/bank-accounts/${bankAccountId}`,
    attachToTransaction: (transactionId: string) =>
      `/api/customer/transactions/${transactionId}/bank-accounts`,
    listForTransaction: (transactionId: string) =>
      `/api/customer/transactions/${transactionId}/bank-accounts`,
    detachFromTransaction: (transactionId: string, bankAccountId: string) =>
      `/api/customer/transactions/${transactionId}/bank-accounts/${bankAccountId}`,
  },

  // Support (Customer)
  support: {
    tickets: {
      create: "/api/customer/support/tickets",
      list: "/api/customer/support/tickets",
      getById: (id: string) => `/api/customer/support/tickets/${id}`,
      getByReference: (reference: string) => `/api/customer/support/tickets/reference/${reference}`,
    },
  },
} as const;
