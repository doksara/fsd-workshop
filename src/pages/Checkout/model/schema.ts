import * as Yup from "yup";

const emailRegex = /\S+@\S+\.\S+/;
const cardNumberRegex = /^\d{16}$/;
const expiryDateRegex = /^\d{2}\/\d{2}$/;
const cvvRegex = /^\d{3,4}$/;

// Validation schema
export const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .required("Email is required")
    .matches(emailRegex, "Email is invalid"),
  phone: Yup.string().required("Phone is required"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  zipCode: Yup.string().required("ZIP code is required"),
  country: Yup.string(),
  paymentMethod: Yup.string().required("Payment method is required"),
  cardNumber: Yup.string().test(
    "card-number-required",
    "Card number is required",
    function (value) {
      const { paymentMethod } = this.parent;
      if (paymentMethod === "credit-card") {
        return Boolean(value && cardNumberRegex.test(value.replace(/\s/g, "")));
      }
      return true;
    }
  ),
  expiryDate: Yup.string().test(
    "expiry-date-required",
    "Expiry date must be MM/YY format",
    function (value) {
      const { paymentMethod } = this.parent;
      if (paymentMethod === "credit-card") {
        return Boolean(value && expiryDateRegex.test(value));
      }
      return true;
    }
  ),
  cvv: Yup.string().test(
    "cvv-required",
    "CVV must be 3-4 digits",
    function (value) {
      const { paymentMethod } = this.parent;
      if (paymentMethod === "credit-card") {
        return Boolean(value && cvvRegex.test(value));
      }
      return true;
    }
  ),
  cardholderName: Yup.string().test(
    "cardholder-name-required",
    "Cardholder name is required",
    function (value) {
      const { paymentMethod } = this.parent;
      if (paymentMethod === "credit-card") {
        return Boolean(value && value.trim().length > 0);
      }
      return true;
    }
  ),
});
