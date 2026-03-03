
export class CreateCustomerContractDto {
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;

  productId: number;
  staffId: number;
  purchaseDate: string; // ISO string
  warrantyEnd: string;  // ISO string
}


// dto/create-care-history.dto.ts
export class CreateCareHistoryDto {
  contractId: number;
  staffId: number;
  note: string;
  type: string; 
}
