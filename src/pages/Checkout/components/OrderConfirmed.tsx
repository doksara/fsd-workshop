import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const OrderConfirmed = () => (
  <div className="flex min-h-screen items-center justify-center bg-gray-50">
    <Card className="w-full max-w-md">
      <CardContent className="p-8 text-center">
        <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
        <h1 className="mb-2 font-bold text-2xl text-gray-900">
          Order Confirmed!
        </h1>
        <p className="mb-6 text-gray-600">
          Thank you for your purchase. You will receive a confirmation email
          shortly.
        </p>
        <Link to="/">
          <Button className="w-full">Continue Shopping</Button>
        </Link>
      </CardContent>
    </Card>
  </div>
);
