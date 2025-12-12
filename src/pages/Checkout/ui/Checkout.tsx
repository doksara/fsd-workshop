import { Link } from "@tanstack/react-router";
import { Formik } from "formik";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { createOrder, createOrderItem } from "@/api/repository";
import {
  type CreditCardInfo,
  type CustomerInfo,
  CustomerInfoForm,
  type PaymentMethod,
  useCustomerInfo,
} from "@/entities/Customer";
import { CartListItem } from "@/features/Cart";
import { useAuth } from "@/shared/lib/supabase";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { useCartStore } from "@/stores/cartStore";

import { EmptyCart } from "./EmptyCart";
import { OrderConfirmed } from "./OrderConfirmed";
import { PaymentInfoForm } from "./PaymentInfoForm";
import { validationSchema } from "../model/schema";

export function Checkout() {
  const { cart, getTotalPrice, getTotalItems, clearCart } = useCartStore();
  const { user } = useAuth();
  const { data } = useCustomerInfo();

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  const initialValues: Omit<CustomerInfo, "id"> &
    CreditCardInfo & { paymentMethod: PaymentMethod } = {
    firstName: data?.firstName || "",
    lastName: data?.lastName || "",
    email: data?.email || "",
    phone: data?.phone || "",
    address: data?.address || "",
    city: data?.city || "",
    zipCode: data?.zipCode || "",
    country: data?.country || "United States",
    paymentMethod: "credit-card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
  };

  const handleSubmit = async () => {
    setIsProcessing(true);

    try {
      const [order] = await createOrder({ userId: user!.id });

      await createOrderItem([
        ...cart.map((cartItem) => ({
          orderId: order.id,
          productId: cartItem.product.id,
          quantity: cartItem.quantity,
        })),
      ]);

      setIsSuccess(true);
      clearCart();
    } catch {
      setIsSuccess(false);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return <OrderConfirmed />;
  }

  if (cart.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <Button size="icon" variant="ghost">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <h1 className="font-bold text-gray-900 text-xl">Checkout</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Formik
              initialValues={initialValues}
              onSubmit={handleSubmit}
              validationSchema={validationSchema}
            >
              {({ isSubmitting, submitForm }) => (
                <form className="space-y-8">
                  <CustomerInfoForm />
                  <PaymentInfoForm />

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <Button
                      className="px-8 py-2"
                      disabled={isProcessing || isSubmitting}
                      onClick={submitForm}
                      type="button"
                    >
                      {isProcessing
                        ? "Processing..."
                        : `Complete Order - $${totalPrice.toFixed(2)}`}
                    </Button>
                  </div>
                </form>
              )}
            </Formik>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {cart.map((item) => (
                    <CartListItem item={item} key={item.product.id} />
                  ))}
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between font-semibold text-lg">
                    <span>Total ({totalItems} items)</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
