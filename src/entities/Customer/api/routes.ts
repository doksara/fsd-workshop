export const getCustomerInformation = (userId: string) =>
  `/customer_info?userId=eq.${userId}&select=*`;

export const updateCustomerInformation = (userId: string) =>
  `/customer_info?userId=eq.${userId}`;
