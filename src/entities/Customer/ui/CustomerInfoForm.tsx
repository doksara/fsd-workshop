import { useFormikContext } from "formik";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import type {
  CreditCardInfo,
  CustomerInfo,
  PaymentMethod,
} from "../model/types";

export function CustomerInfoForm() {
  const { values, errors, touched, setFieldValue } = useFormikContext<
    CustomerInfo & CreditCardInfo & { paymentMethod: PaymentMethod }
  >();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="firstName"
            >
              First Name *
            </label>
            <Input
              className={
                errors.firstName && touched.firstName ? "border-red-500" : ""
              }
              id="firstName"
              onChange={(e) => setFieldValue("firstName", e.target.value)}
              placeholder="John"
              value={values.firstName}
            />
            {errors.firstName && touched.firstName && (
              <p className="mt-1 text-red-500 text-sm">{errors.firstName}</p>
            )}
          </div>
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="lastName"
            >
              Last Name *
            </label>
            <Input
              className={
                errors.lastName && touched.lastName ? "border-red-500" : ""
              }
              id="lastName"
              onChange={(e) => setFieldValue("lastName", e.target.value)}
              placeholder="Doe"
              value={values.lastName}
            />
            {errors.lastName && touched.lastName && (
              <p className="mt-1 text-red-500 text-sm">{errors.lastName}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="email"
            >
              Email *
            </label>
            <Input
              className={errors.email && touched.email ? "border-red-500" : ""}
              id="email"
              onChange={(e) => setFieldValue("email", e.target.value)}
              placeholder="john@example.com"
              type="email"
              value={values.email}
            />
            {errors.email && touched.email && (
              <p className="mt-1 text-red-500 text-sm">{errors.email}</p>
            )}
          </div>
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="phone"
            >
              Phone *
            </label>
            <Input
              className={errors.phone && touched.phone ? "border-red-500" : ""}
              id="phone"
              onChange={(e) => setFieldValue("phone", e.target.value)}
              placeholder="+1 (555) 123-4567"
              value={values.phone}
            />
            {errors.phone && touched.phone && (
              <p className="mt-1 text-red-500 text-sm">{errors.phone}</p>
            )}
          </div>
        </div>

        <div>
          <label
            className="mb-1 block font-medium text-gray-700 text-sm"
            htmlFor="address"
          >
            Address *
          </label>
          <Input
            className={
              errors.address && touched.address ? "border-red-500" : ""
            }
            id="address"
            onChange={(e) => setFieldValue("address", e.target.value)}
            placeholder="123 Main Street"
            value={values.address}
          />
          {errors.address && touched.address && (
            <p className="mt-1 text-red-500 text-sm">{errors.address}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="city"
            >
              City *
            </label>
            <Input
              className={errors.city && touched.city ? "border-red-500" : ""}
              id="city"
              onChange={(e) => setFieldValue("city", e.target.value)}
              placeholder="New York"
              value={values.city}
            />
            {errors.city && touched.city && (
              <p className="mt-1 text-red-500 text-sm">{errors.city}</p>
            )}
          </div>
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="zipCode"
            >
              ZIP Code *
            </label>
            <Input
              className={
                errors.zipCode && touched.zipCode ? "border-red-500" : ""
              }
              id="zipCode"
              onChange={(e) => setFieldValue("zipCode", e.target.value)}
              placeholder="10001"
              value={values.zipCode}
            />
            {errors.zipCode && touched.zipCode && (
              <p className="mt-1 text-red-500 text-sm">{errors.zipCode}</p>
            )}
          </div>
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="country"
            >
              Country
            </label>
            <Input
              id="country"
              onChange={(e) => setFieldValue("country", e.target.value)}
              placeholder="United States"
              value={values.country}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
