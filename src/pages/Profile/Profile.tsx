import { Formik } from "formik";
import { createCustomerInformation } from "@/api/repository";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";

import { useCustomerInfo } from "./hooks/useCustomerInfo";
import { validationSchema } from "./validation";
import { CustomerInfoForm } from "../Checkout/components/CustomerInfoForm";
import type { CustomerInfo } from "../Checkout/interface";

type CustomerInfoFormValues = Omit<CustomerInfo, "id">;

export function Profile() {
  const { user } = useAuth();
  const { addToast } = useToast();

  const { data: customerInfo, isLoading } = useCustomerInfo();

  const handleSubmit = async (values: CustomerInfoFormValues) => {
    try {
      await createCustomerInformation(user!.id, {
        ...values,
        id: customerInfo?.id,
        userId: user!.id,
      });

      addToast({
        title: "Profile updated successfully!",
        description: "Your profile has been updated successfully.",
        variant: "success",
      });
    } catch {
      addToast({
        title: "Something went wrong!",
        description: "Something went wrong while updating your profile.",
        variant: "error",
      });
    }
  };

  if (isLoading) {
    return <Spinner />;
  }

  const initialValues: CustomerInfoFormValues = {
    firstName: customerInfo?.firstName || "",
    lastName: customerInfo?.lastName || "",
    email: customerInfo?.email || "",
    phone: customerInfo?.phone || "",
    address: customerInfo?.address || "",
    city: customerInfo?.city || "",
    zipCode: customerInfo?.zipCode || "",
    country: customerInfo?.country || "",
  };

  return (
    <div className="mx-auto max-w-4xl grow-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-bold text-3xl text-gray-900">Profile</h1>
        <p className="mt-2 text-gray-600 text-lg">
          Manage your personal information and preferences.
        </p>
      </div>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        {({ handleSubmit: onSubmit, isSubmitting, dirty, resetForm }) => (
          <form className="space-y-6" onSubmit={onSubmit}>
            <CustomerInfoForm />

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button
                    className="bg-blue-600 hover:bg-blue-700"
                    disabled={isSubmitting || !dirty}
                    type="submit"
                  >
                    {isSubmitting ? "Saving..." : "Save Changes"}
                  </Button>
                  {dirty && (
                    <Button
                      onClick={() => resetForm()}
                      type="button"
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </form>
        )}
      </Formik>
    </div>
  );
}
