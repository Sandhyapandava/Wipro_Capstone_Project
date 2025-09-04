export interface Payment {
  id?: number;
  fromAccountId: number;
  toAccountId: number;
  amount: number;
  status: PaymentStatus;
  timestamp?: Date;
  transferType: TransferType;
  description?: string;
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}

export enum TransferType {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL'
}

export interface TransferRequest {
  fromAccountId: number;
  toAccountNumber: string;
  amount: number;
  transferType: TransferType;
  description?: string;
}
