import type * as Yup from "yup";

import type {
  loginValidationSchema,
  registrationValidationSchema,
} from "./schema";

export type LoginFormValues = Yup.InferType<typeof loginValidationSchema>;

export type RegistrationFormValues = Yup.InferType<
  typeof registrationValidationSchema
>;
