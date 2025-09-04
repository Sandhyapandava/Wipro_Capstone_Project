export interface AuditLog {
  id?: number;
  eventType: string;
  details: string;
  timestamp?: Date;
  // Additional properties used in components
  action: string;
  userId: number;
  userRole: string;
  ipAddress?: string;
}
