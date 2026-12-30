
import axios from "@/lib/axios";
import type { Order } from "@/types/order";

/* =========================================================
   TIMEZONE
========================================================= */

export function getClientTimezone(): string {
  try {
    const timezone =
      Intl.DateTimeFormat().resolvedOptions().timeZone;

    return timezone || "UTC";
  } catch (error) {
    console.warn(
      "Could not detect client timezone. Falling back to UTC.",
      error
    );

    return "UTC";
  }
}

/* =========================================================
   CLIENT CURRENCY
========================================================= */

/**
 * Detects the client's preferred display currency.
 *
 * USD remains the base pricing currency.
 * KES is deliberately excluded from client-facing displays.
 */
export function getClientCurrency(): string {
  try {
    const locale =
      Intl.DateTimeFormat().resolvedOptions().locale;

    const regionMatch = locale.match(/[-_]([A-Z]{2})(?:[-_]|$)/i);
    const region = regionMatch?.[1]?.toUpperCase();

    const currencyByRegion: Record<string, string> = {
      US: "USD",
      GB: "GBP",
      CA: "CAD",
      AU: "AUD",
      NZ: "NZD",
      EU: "EUR",
      DE: "EUR",
      FR: "EUR",
      IT: "EUR",
      ES: "EUR",
      NL: "EUR",
      BE: "EUR",
      IE: "EUR",
      PT: "EUR",
      AT: "EUR",
      FI: "EUR",
      GR: "EUR",
      JP: "JPY",
      CN: "CNY",
      IN: "INR",
      AE: "AED",
      SA: "SAR",
      ZA: "ZAR",
      NG: "NGN",
      GH: "GHS",
      UG: "UGX",
      TZ: "TZS",
      KE: "USD",
    };

    return currencyByRegion[region || ""] || "USD";
  } catch (error) {
    console.warn(
      "Could not detect client currency. Falling back to USD.",
      error
    );

    return "USD";
  }
}

/* =========================================================
   CREATE ORDER PAYLOAD
========================================================= */

export interface CreateOrderPayload {
  title: string;
  subject: string;
  service_type: string;
  academic_level: string;
  pages: number;
  spacing: string;
  citation_style: string;
  deadline: string;
  timezone?: string;
  client_timezone?: string;
  instructions: string;
  budget?: number | null;
}

/* =========================================================
   PRICE PREVIEW PAYLOAD
========================================================= */

export interface PricePreviewPayload {
  pages: number;
  academic_level: string;
  deadline_hours: number;
  subject?: string;
  service_type?: string;
  title?: string;
  instructions?: string;
  timezone?: string;
  client_timezone?: string;
  currency?: string;
}

/* =========================================================
   PRICE PREVIEW RESPONSE
========================================================= */

export interface PricePreviewResponse {
  technical?: boolean;
  requires_admin_review?: boolean;
  currency: string;
  base_price_per_page_usd?: number | null;
  deadline_multiplier?: number | null;
  price_per_page_usd?: number | null;
  total_usd?: number | null;
  total_converted?: string | null;
  message?: string | null;
  timezone?: string | null;
  client_timezone?: string | null;
}

/* =========================================================
   ORDER SERVICE
========================================================= */

const orderService = {
  /* =======================================================
     GET ALL ORDERS
  ======================================================= */

  async getOrders(): Promise<Order[]> {
    const response = await axios.get("/orders");

    return response.data;
  },

  /* =======================================================
     GET SINGLE ORDER
  ======================================================= */

  async getOrder(
    id: string | number
  ): Promise<Order> {
    const response = await axios.get(`/orders/${id}`);

    return response.data;
  },

  /* =======================================================
     CREATE ORDER
  ======================================================= */

  async createOrder(
    data: CreateOrderPayload
  ) {
    const detectedTimezone = getClientTimezone();

    const timezone =
      data.timezone ||
      data.client_timezone ||
      detectedTimezone;

    const payload: CreateOrderPayload = {
      ...data,
      timezone,
      client_timezone: timezone,
    };

    const response = await axios.post(
      "/orders",
      payload
    );

    return response.data;
  },

  /* =======================================================
     UPDATE ORDER
  ======================================================= */

  async updateOrder(
    id: string | number,
    data: Partial<CreateOrderPayload>
  ) {
    const timezone =
      data.timezone ||
      data.client_timezone ||
      getClientTimezone();

    const payload: Partial<CreateOrderPayload> = {
      ...data,
      timezone,
      client_timezone: timezone,
    };

    const response = await axios.put(
      `/orders/${id}`,
      payload
    );

    return response.data;
  },

  /* =======================================================
     DELETE ORDER
  ======================================================= */

  async deleteOrder(
    id: string | number
  ) {
    const response = await axios.delete(
      `/orders/${id}`
    );

    return response.data;
  },

  /* =======================================================
     PRICE PREVIEW
  ======================================================= */

  /**
   * The backend calculates the full amount due.
   *
   * Normal academic work:
   * High School = $10/page
   * University  = $12/page
   * Masters     = $18/page
   *
   * Deadline multiplier:
   * < 12 hours  = 2.0
   * <= 24 hours = 1.5
   * <= 72 hours = 1.2
   * > 72 hours  = 1.0
   *
   * The full amount is due upfront.
   *
   * Technical/programming work requires admin review.
   */
  async previewPrice(
    data: PricePreviewPayload
  ): Promise<PricePreviewResponse> {
    const detectedTimezone = getClientTimezone();

    const timezone =
      data.timezone ||
      data.client_timezone ||
      detectedTimezone;

    let currency = (
      data.currency || getClientCurrency()
    ).toUpperCase();

    if (currency === "KES") {
      currency = "USD";
    }

    const payload: PricePreviewPayload = {
      ...data,
      timezone,
      client_timezone: timezone,
      currency,
    };

    const response = await axios.post(
      "/assignments/preview-price",
      payload
    );

    return response.data;
  },
};

export default orderService;
