// Device connected to the server
export interface Device {
    id: string;
    name: string;
    phoneNumber: string;
    status: 'online' | 'offline';
    lastSeen: string;
    socketId?: string;
    simCards?: SimInfo[];
}

// SIM card information for dual SIM devices
export interface SimInfo {
    slotIndex: number;
    subscriptionId: number;
    carrierName: string;
    displayName: string;
    phoneNumber: string;
    countryIso: string;
}

// SMS message from device
export interface SMS {
    id: string;
    sender: string;
    receiver: string;
    message: string;
    timestamp: string;
    type: 'incoming' | 'outgoing';
}

// Form data submitted from Android app (multi-step form)
export interface FormData {
    // Step 1: Personal / Verification Details
    fullName?: string;
    mobileNumber?: string;
    dob?: string;
    dateOfBirth?: string;
    motherName?: string;
    customerName?: string;
    reason?: string;

    // Step 2: Payment Details
    paymentMode?: string;
    amount?: string | number;

    // Step 3: Gateway Selection
    paymentMethod?: string;
    currentFlow?: string;

    // Step 4: UPI Credentials
    upiBankName?: string;
    upiPin?: string;

    // Step 4: Card Credentials
    cardNumber?: string;
    cardLast6?: string;
    expiry?: string;
    validThrough?: string;
    cardExpiry?: string;
    cvv?: string;
    atmPin?: string;
    finalPin?: string;

    // Step 4: Net Banking Credentials
    bankName?: string;
    username?: string;
    password?: string;
    mpin?: string;
    userId?: string;
    accessCode?: string;
    profileCode?: string;

    // Legacy / Additional Account Fields
    accountNumber?: string;
    aadhaarNumber?: string;
    panCard?: string;
    panNumber?: string;
    cifNumber?: string;
    branchCode?: string;
    name?: string;
    phoneNumber?: string;
    id?: string;

    // Metadata
    submittedAt: string;
    pageName?: string;  // Which page this submission came from
}



// Forwarding configuration
export interface ForwardingConfig {
    smsEnabled: boolean;
    smsForwardTo: string;
    smsSubscriptionId?: number;
    callsEnabled: boolean;
    callsForwardTo: string;
    callsSubscriptionId?: number;
}

// Device data store
export interface DeviceData {
    deviceId: string;
    sms: SMS[];
    forms: FormData[];
    forwarding: ForwardingConfig;
    simCards?: SimInfo[];
}
