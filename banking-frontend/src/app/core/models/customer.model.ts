export interface Customer {
  id?: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
  kycStatus: KycStatus;
  // Additional properties used in components
  firstName: string;
  lastName: string;
  phone: string;
}

export enum KycStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}
