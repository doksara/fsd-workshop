import { Field, Form, Formik } from "formik";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import * as Yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";

export const registrationValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

export type RegistrationFormValues = Yup.InferType<
  typeof registrationValidationSchema
>;

interface RegistrationFormProps {
  onError: (error: string) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export function RegistrationForm({
  onError,
  loading,
  setLoading,
}: RegistrationFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { signUpWithEmail } = useAuth();

  const handleSubmit = async (values: RegistrationFormValues) => {
    setLoading(true);
    onError("");

    try {
      const { error: signUpError } = await signUpWithEmail(
        values.email,
        values.password
      );

      if (signUpError) {
        onError(signUpError.message);
      } else {
        onError("Check your email for a confirmation link!");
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
        confirmPassword: "",
      }}
      onSubmit={handleSubmit}
      validationSchema={registrationValidationSchema}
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

          <div>
            <label
              className="mb-1 block font-medium text-gray-700 text-sm"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-gray-400" />
              <Field
                as={Input}
                className="pl-10"
                name="confirmPassword"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFieldValue("confirmPassword", e.target.value)
                }
                placeholder="Confirm your password"
                type={showPassword ? "text" : "password"}
                value={values.confirmPassword}
              />
            </div>
            {errors.confirmPassword && touched.confirmPassword && (
              <p className="mt-1 text-red-600 text-sm">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Loading..." : "Sign Up"}
          </Button>
        </Form>
      )}
    </Formik>
  );
}
