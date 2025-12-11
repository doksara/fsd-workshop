import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center bg-gray-50">
    <Card className="w-full max-w-md">
      <CardContent className="p-8 text-center">
        <h1 className="mb-2 font-bold text-2xl text-gray-900">
          Product Not Found
        </h1>
        <p className="mb-6 text-gray-600">
          The product you're looking for doesn't exist.
        </p>
        <Link to="/">
          <Button className="w-full">Back to Shop</Button>
        </Link>
      </CardContent>
    </Card>
  </div>
);
