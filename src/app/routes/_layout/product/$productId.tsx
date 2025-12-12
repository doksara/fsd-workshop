import { createFileRoute } from "@tanstack/react-router";
import { getProduct } from "@/api/routes";
import { ProductDetails } from "@/pages/ProductDetails";
import { getJson } from "@/shared/api";
import { Spinner } from "@/shared/ui/spinner";
import type { Product } from "@/stores/cartStore";

export const Route = createFileRoute("/_layout/product/$productId")({
  component: ProductDetails,
  pendingComponent: () => <Spinner />,
  loader: async ({ params }) => {
    const products = await getJson<Product[]>(getProduct(+params.productId));
    return products[0];
  },
  head: ({ loaderData: product }) => {
    const productName = product?.name ?? "Product";
    const productDescription =
      product?.description ??
      "Discover our premium products with detailed information, specifications, and customer reviews. Find the perfect item for your needs.";
    const productImage = product?.images?.[0] ?? product?.image ?? "";

    return {
      meta: [
        {
          title: `${productName} :: vibeshop`,
        },
        {
          name: "description",
          content: productDescription,
        },
        {
          property: "og:title",
          content: `${productName} :: vibeshop`,
        },
        {
          property: "og:description",
          content: productDescription,
        },
        {
          property: "og:image",
          content: productImage,
        },
        {
          property: "og:type",
          content: "product",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:title",
          content: `${productName} :: vibeshop`,
        },
        {
          name: "twitter:description",
          content: productDescription,
        },
        {
          name: "twitter:image",
          content: productImage,
        },
      ],
    };
  },
});
