export interface InventoryItem {
  id: string;
  name: string;
  category: 'clothes' | 'projector' | 'table_cloth' | 'other';
  pricePerDay: number;
  stockQuantity: number;
}

export interface CustomerInfo {
  fullName: string;
  phoneNumber: string;
  communityType: 'IIUM' | 'NON-IIUM';
  organizationName: string;
  programName: string;
}

export interface RentalBooking {
  id: string;
  customerInfo: CustomerInfo;
  itemId: string;
  startDate: string;
  endDate: string;
  rentalDays: number;
  totalPrice: number;
  paymentStatus: 'pending' | 'approved' | 'declined' | 'returned' | 'late_returned';
  paymentReceipts: string[]; // URLs or base64
  fineAmount?: number;
  fineReceipt?: string;
}
