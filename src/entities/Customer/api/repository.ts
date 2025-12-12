import { postJson } from "@/shared/api";

import * as routes from "./routes";
import type { CustomerInfo, UpdateCustomerInfo } from "../model/types";

export const createCustomerInformation = (
  userId: string,
  data: UpdateCustomerInfo
) => postJson<CustomerInfo>(routes.updateCustomerInformation(userId), data);
