import { createStorefrontApiClient } from "@shopify/storefront-api-client";

// TODO: wire up real storefront queries once Shopify is connected
export const shopifyClient = createStorefrontApiClient({
  storeDomain: process.env.SHOPIFY_STORE_DOMAIN ?? "",
  apiVersion: process.env.SHOPIFY_API_VERSION ?? "2025-01",
  publicAccessToken: process.env.SHOPIFY_STOREFRONT_TOKEN ?? "",
});
