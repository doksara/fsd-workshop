import * as Yup from "yup";

export const validationSchema = Yup.object({
  firstName: Yup.string().trim().required("First name is required"),
  lastName: Yup.string().trim().required("Last name is required"),
  email: Yup.string()
    .trim()
    .required("Email is required")
    .email("Please enter a valid email address"),
  phone: Yup.string().trim().required("Phone number is required"),
  address: Yup.string().trim().required("Address is required"),
  city: Yup.string().trim().required("City is required"),
  zipCode: Yup.string().trim().required("ZIP code is required"),
  country: Yup.string().trim().required("Country is required"),
});
