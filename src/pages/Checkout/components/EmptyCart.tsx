import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const EmptyCart = () => (
  <div className="flex min-h-screen items-center justify-center bg-gray-50">
    <Card className="w-full max-w-md">
      <CardContent className="p-8 text-center">
        <h1 className="mb-2 font-bold text-2xl text-gray-900">
          Your cart is empty
        </h1>
        <p className="mb-6 text-gray-600">
          Add some items to your cart before checking out.
        </p>
        <Link to="/">
          <Button className="w-full">Continue Shopping</Button>
        </Link>
      </CardContent>
    </Card>
  </div>
);
