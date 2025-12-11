import { Link } from "@tanstack/react-router";
import { FileQuestion, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-lg">
        <CardContent className="flex flex-col items-center p-12 text-center">
          <div className="mb-6 flex size-24 items-center justify-center rounded-full bg-gray-100">
            <FileQuestion className="size-12 text-gray-400" />
          </div>
          <h1 className="mb-3 font-bold text-4xl text-gray-900">404</h1>
          <h2 className="mb-4 font-semibold text-gray-800 text-xl">
            Page Not Found
          </h2>
          <p className="mb-8 max-w-md text-gray-600">
            The page you're looking for doesn't exist or has been moved. Let's
            get you back to shopping!
          </p>
          <Link to="/">
            <Button className="gap-2" size="lg">
              <Home className="size-5" />
              Back to Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
