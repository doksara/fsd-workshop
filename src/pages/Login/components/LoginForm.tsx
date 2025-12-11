import { Field, Form, Formik } from "formik";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import * as Yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";

export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export type LoginFormValues = Yup.InferType<typeof loginValidationSchema>;

interface LoginFormProps {
  onSuccess: () => void;
  onError: (error: string) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export function LoginForm({
  onSuccess,
  onError,
  loading,
  setLoading,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { signInWithEmail } = useAuth();

  const handleSubmit = async (values: LoginFormValues) => {
    setLoading(true);
    onError("");

    try {
      const { error: signInError } = await signInWithEmail(
        values.email,
        values.password
      );

      if (signInError) {
        onError(signInError.message);
      } else {
        onSuccess();
      }
    } catch {
      onError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Formik
      initialValues={{
        email: "",
        password: "",
      }}
      onSubmit={handleSubmit}
      validationSchema={loginValidationSchema}
    >
      {({ errors, touched, values, setFieldValue }) => (
        <Form className="space-y-4">
          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="email"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-gray-400" />
              <Field
                as={Input}
                className="pl-10"
                name="email"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFieldValue("email", e.target.value)
                }
                placeholder="Enter your email"
                type="email"
                value={values.email}
              />
            </div>
            {errors.email && touched.email && (
              <p className="mt-1 text-red-600 text-sm">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-gray-400" />
              <Field
                as={Input}
                className="pr-10 pl-10"
                name="password"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFieldValue("password", e.target.value)
                }
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                value={values.password}
              />
              <button
                className="-translate-y-1/2 absolute top-1/2 right-3 transform text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
                type="button"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && touched.password && (
              <p className="mt-1 text-red-600 text-sm">{errors.password}</p>
            )}
          </div>

          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Loading..." : "Sign In"}
          </Button>
        </Form>
      )}
    </Formik>
  );
}
