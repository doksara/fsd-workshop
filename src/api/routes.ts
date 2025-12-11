export const getProducts = () => "/product?select=*,category(id,name,slug)";

export const getSimilarProducts = (categoryId: number) =>
  `/product?categoryId=eq.${categoryId}&select=*,category(id,name,slug)`;

export const getProduct = (productId: number) =>
  `/product?id=eq.${productId}&select=*,category(id,name,slug)`;

export const getCategories = () => "/category";

export const order = () => "/order";

export const orderItem = () => "/order_item";

export const getOrders = (userId: string) =>
  `/order?userId=eq.${userId}&select=*,order_item(id,quantity,product(*))`;

export const getCustomerInformation = (userId: string) =>
  `/customer_info?userId=eq.${userId}&select=*`;

export const updateCustomerInformation = (userId: string) =>
  `/customer_info?userId=eq.${userId}`;
