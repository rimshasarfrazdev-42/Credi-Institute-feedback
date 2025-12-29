export const notificationsData = [
  {
    id: "n1",
    title: "State License Renewal Required",
    message:
      "Your State Medical License expires on Nov 15, 2025. Action required within 15 days.",
    type: "warning", // warning | success | info | error
    category: "Credential",
    status: "unread", // unread | read
    isNew: true,
    createdAt: "2025-01-10T12:00:00Z",
    isHighlighted: true, // shows the blue left bar like the screenshot
  },
  {
    id: "n2",
    title: "License Verification Complete",
    message:
      "Your Medical License has been verified successfully on Oct 10, 2025.",
    type: "success",
    category: "Credential",
    status: "read",
    isNew: false,
    createdAt: "2025-01-16T10:00:00Z",
  },
  {
    id: "n3",
    title: "DEA Certificate Expiring Soon",
    message:
      "Your DEA Certificate will expire in 30 days. Please renew to maintain compliance.",
    type: "warning",
    category: "Credential",
    status: "unread",
    isNew: false,
    createdAt: "2025-01-16T07:00:00Z",
  },
  {
    id: "n4",
    title: "New Access Request",
    message:
      "Memorial Hospital has requested access to your credentialing documents.",
    type: "info",
    category: "Access",
    status: "unread",
    isNew: false,
    createdAt: "2025-01-15T18:00:00Z",
  },
  {
    id: "n5",
    title: "Failed Verification",
    message:
      "Unable to verify ACLS Certification. Please review and resubmit documentation.",
    type: "error",
    category: "Credential",
    status: "read",
    isNew: false,
    createdAt: "2025-01-16T10:30:00Z",
  },
];