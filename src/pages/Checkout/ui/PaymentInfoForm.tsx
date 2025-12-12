import { useFormikContext } from "formik";
import { CreditCard, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import type {
  CreditCardInfo,
  CustomerInfo,
  PaymentMethod,
} from "../model/types";

const expiryDateRegex = /^\d{2}\/\d{2}$/;

export function PaymentInfoForm() {
  const { values, errors, touched, setFieldValue } = useFormikContext<
    CustomerInfo & CreditCardInfo & { paymentMethod: PaymentMethod }
  >();

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts: string[] = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    }
    return v;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Method</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <label className="flex cursor-pointer items-center space-x-3">
            <input
              checked={values.paymentMethod === "credit-card"}
              className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
              name="paymentMethod"
              onChange={(e) =>
                setFieldValue("paymentMethod", e.target.value as PaymentMethod)
              }
              type="radio"
              value="credit-card"
            />
            <CreditCard className="h-5 w-5 text-gray-400" />
            <span className="font-medium text-gray-700 text-sm">
              Credit Card
            </span>
          </label>

          <label className="flex cursor-pointer items-center space-x-3">
            <input
              checked={values.paymentMethod === "on-delivery"}
              className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
              name="paymentMethod"
              onChange={(e) =>
                setFieldValue("paymentMethod", e.target.value as PaymentMethod)
              }
              type="radio"
              value="on-delivery"
            />
            <Truck className="h-5 w-5 text-gray-400" />
            <span className="font-medium text-gray-700 text-sm">
              Pay on Delivery
            </span>
          </label>
        </div>

        {/* Credit Card Form */}
        {values.paymentMethod === "credit-card" && (
          <div className="mt-6 space-y-4 border-t pt-6">
            <div>
              <label
                className="mb-1 block font-medium text-gray-700 text-sm"
                htmlFor="cardNumber"
              >
                Card Number *
              </label>
              <Input
                className={
                  errors.cardNumber && touched.cardNumber
                    ? "border-red-500"
                    : ""
                }
                id="cardNumber"
                maxLength={19}
                onChange={(e) =>
                  setFieldValue("cardNumber", formatCardNumber(e.target.value))
                }
                placeholder="1234 5678 9012 3456"
                value={values.cardNumber}
              />
              {errors.cardNumber && touched.cardNumber && (
                <p className="mt-1 text-red-500 text-sm">{errors.cardNumber}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label
                  className="mb-1 block font-medium text-gray-700 text-sm"
                  htmlFor="expiryDate"
                >
                  Expiry Date *
                </label>
                <Input
                  className={
                    errors.expiryDate && touched.expiryDate
                      ? "border-red-500"
                      : ""
                  }
                  id="expiryDate"
                  maxLength={5}
                  onChange={(e) =>
                    setFieldValue(
                      "expiryDate",
                      e.target.value
                        .replace(/\D/g, "")
                        .replace(expiryDateRegex, "$1/$2")
                        .substring(0, 5)
                    )
                  }
                  placeholder="MM/YY"
                  value={values.expiryDate}
                />
                {errors.expiryDate && touched.expiryDate && (
                  <p className="mt-1 text-red-500 text-sm">
                    {errors.expiryDate}
                  </p>
                )}
              </div>
              <div>
                <label
                  className="mb-1 block font-medium text-gray-700 text-sm"
                  htmlFor="cvv"
                >
                  CVV *
                </label>
                <Input
                  className={errors.cvv && touched.cvv ? "border-red-500" : ""}
                  id="cvv"
                  maxLength={4}
                  onChange={(e) =>
                    setFieldValue(
                      "cvv",
                      e.target.value.replace(/\D/g, "").substring(0, 4)
                    )
                  }
                  placeholder="123"
                  value={values.cvv}
                />
                {errors.cvv && touched.cvv && (
                  <p className="mt-1 text-red-500 text-sm">{errors.cvv}</p>
                )}
              </div>
            </div>

            <div>
              <label
                className="mb-1 block font-medium text-gray-700 text-sm"
                htmlFor="cardholderName"
              >
                Cardholder Name *
              </label>
              <Input
                className={
                  errors.cardholderName && touched.cardholderName
                    ? "border-red-500"
                    : ""
                }
                id="cardholderName"
                onChange={(e) =>
                  setFieldValue("cardholderName", e.target.value)
                }
                placeholder="John Doe"
                value={values.cardholderName}
              />
              {errors.cardholderName && touched.cardholderName && (
                <p className="mt-1 text-red-500 text-sm">
                  {errors.cardholderName}
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
