export interface CustomerInfo {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  country: string;
}

export type PaymentMethod = "credit-card" | "on-delivery";

export interface CreditCardInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

export type UpdateCustomerInfo = Omit<CustomerInfo, "id"> & {
  id?: number;
  userId: string;
};
