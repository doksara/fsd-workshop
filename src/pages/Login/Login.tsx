import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { IconApple } from "@/components/icons/IconApple";
import { IconFacebook } from "@/components/icons/IconFacebook";
import { IconGoogle } from "@/components/icons/IconGoogle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";

import { LoginForm } from "./components/LoginForm";
import { RegistrationForm } from "./components/RegistrationForm";

export function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { signInWithOAuth } = useAuth();
  const navigate = useNavigate();

  const handleFormSuccess = () => {
    if (!isSignUp) {
      navigate({ to: "/" });
    }
  };

  const handleFormError = (errorMessage: string) => {
    setError(errorMessage);
  };

  const handleOAuthSignIn = async (
    provider: "google" | "facebook" | "apple"
  ) => {
    setLoading(true);
    setError("");

    try {
      const { error: signInError } = await signInWithOAuth(provider);
      if (signInError) {
        setError(signInError.message);
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/">
            <Button
              className="absolute top-4 left-4"
              size="icon"
              variant="ghost"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h2 className="mt-6 font-bold text-3xl text-gray-900">
            {isSignUp ? "Create your account" : "Sign in to your account"}
          </h2>
          <p className="mt-2 text-gray-600 text-sm">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              className="font-medium text-blue-600 hover:text-blue-500"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
              }}
              type="button"
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">
              {isSignUp ? "Sign Up" : "Sign In"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* OAuth Buttons */}
            <div className="space-y-3">
              <Button
                className="w-full"
                disabled={loading}
                onClick={() => handleOAuthSignIn("google")}
                variant="outline"
              >
                <IconGoogle />
                Continue with Google
              </Button>

              <Button
                className="w-full"
                disabled={loading}
                onClick={() => handleOAuthSignIn("facebook")}
                variant="outline"
              >
                <IconFacebook />
                Continue with Facebook
              </Button>

              <Button
                className="w-full"
                disabled={loading}
                onClick={() => handleOAuthSignIn("apple")}
                variant="outline"
              >
                <IconApple />
                Continue with Apple
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-gray-300 border-t" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">
                  Or continue with email
                </span>
              </div>
            </div>

            {/* Email Form */}
            <div className="space-y-4">
              {isSignUp ? (
                <RegistrationForm
                  loading={loading}
                  onError={handleFormError}
                  setLoading={setLoading}
                />
              ) : (
                <LoginForm
                  loading={loading}
                  onError={handleFormError}
                  onSuccess={handleFormSuccess}
                  setLoading={setLoading}
                />
              )}

              {error && (
                <div className="rounded-md bg-red-50 p-3 text-center text-red-600 text-sm">
                  {error}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
