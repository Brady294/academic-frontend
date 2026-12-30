
import api from "@/lib/axios";

export interface PaymentMethod {
  id: number;
  method_code: string;
  display_name: string;
  recipient_name: string | null;
  recipient_phone: string | null;
  account_details: string | null;
  instructions: string;
  is_active: boolean;
  sort_order: number;
}

export interface PaymentClaim {
  id: number;
  order_id: number;
  user_id: number;
  payment_method: string;
  status: "pending" | "approved" | "rejected";
  amount_received_kes: number | null;
  review_note: string | null;
  reviewed_by: number | null;
  submitted_at: string;
  reviewed_at: string | null;
  first_name?: string;
  last_name?: string;
  email?: string;
}

export interface OrderPaymentInfo {
  success: boolean;
  order: {
    id: number;
    budget: number | string | null;
    amount_due?: number | string | null;
    amount_due_local?: number | string | null;
    local_currency?: string;
    pricing_status: string | null;
    payment_approved: boolean;
  };
  amount_due_local?: number | string | null;
  local_currency?: string;
  payment_methods: PaymentMethod[];
  claims: PaymentClaim[];
  latest_claim: PaymentClaim | null;
}

export interface PaymentMethodsResponse {
  success: boolean;
  payment_methods: PaymentMethod[];
}

export interface PaymentClaimsResponse {
  success: boolean;
  claims: PaymentClaim[];
}

export interface SubmitPaymentClaimPayload {
  payment_method: string;
}

export interface ReviewPaymentClaimPayload {
  status: "approved" | "rejected";
  amount_received_kes?: number;
  review_note?: string;
}

export interface PaymentMethodPayload {
  method_code: string;
  display_name: string;
  recipient_name?: string | null;
  recipient_phone?: string | null;
  account_details?: string | null;
  instructions: string;
  is_active?: boolean;
  sort_order?: number;
}

export interface PaymentActionResponse {
  success: boolean;
  message?: string;
  claim?: PaymentClaim;
  payment_method?: PaymentMethod;
}

/*
|--------------------------------------------------------------------------
| GET ACTIVE PAYMENT METHODS
|--------------------------------------------------------------------------
|
| GET /api/order-payments/methods
|
*/

export async function getPaymentMethods(): Promise<PaymentMethodsResponse> {
  const response = await api.get<PaymentMethodsResponse>(
    "/order-payments/methods"
  );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| GET ORDER PAYMENT INFORMATION
|--------------------------------------------------------------------------
|
| GET /api/order-payments/orders/:orderId
|
| The requested currency is used to calculate the client's local
| display amount. KES is not used as a client-facing currency.
|
*/

export async function getOrderPaymentInfo(
  orderId: string | number,
  currency: string = "USD"
): Promise<OrderPaymentInfo> {
  const response = await api.get<OrderPaymentInfo>(
    `/order-payments/orders/${orderId}`,
    {
      params: {
        currency,
      },
    }
  );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| SUBMIT PAYMENT CLAIM
|--------------------------------------------------------------------------
|
| POST /api/order-payments/orders/:orderId/claims
|
| The student confirms that payment has been sent.
| This does not approve or mark the order as paid.
|
*/

export async function submitPaymentClaim(
  orderId: string | number,
  payload: SubmitPaymentClaimPayload
): Promise<PaymentActionResponse> {
  const response = await api.post<PaymentActionResponse>(
    `/order-payments/orders/${orderId}/claims`,
    payload
  );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| GET PAYMENT CLAIMS FOR ADMIN ORDER
|--------------------------------------------------------------------------
|
| GET /api/order-payments/admin/orders/:orderId/claims
|
*/

export async function getAdminOrderPaymentClaims(
  orderId: string | number
): Promise<PaymentClaimsResponse> {
  const response = await api.get<PaymentClaimsResponse>(
    `/order-payments/admin/orders/${orderId}/claims`
  );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| REVIEW PAYMENT CLAIM
|--------------------------------------------------------------------------
|
| PATCH /api/order-payments/admin/claims/:claimId
|
| Admin approval requires the actual KES amount received.
|
*/

export async function reviewPaymentClaim(
  claimId: string | number,
  payload: ReviewPaymentClaimPayload
): Promise<PaymentActionResponse> {
  const response = await api.patch<PaymentActionResponse>(
    `/order-payments/admin/claims/${claimId}`,
    payload
  );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| CREATE PAYMENT METHOD
|--------------------------------------------------------------------------
|
| POST /api/order-payments/admin/methods
|
*/

export async function createPaymentMethod(
  payload: PaymentMethodPayload
): Promise<PaymentActionResponse> {
  const response = await api.post<PaymentActionResponse>(
    "/order-payments/admin/methods",
    payload
  );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| UPDATE PAYMENT METHOD
|--------------------------------------------------------------------------
|
| PUT /api/order-payments/admin/methods/:methodId
|
*/

export async function updatePaymentMethod(
  methodId: string | number,
  payload: PaymentMethodPayload
): Promise<PaymentActionResponse> {
  const response = await api.put<PaymentActionResponse>(
    `/order-payments/admin/methods/${methodId}`,
    payload
  );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| DEACTIVATE PAYMENT METHOD
|--------------------------------------------------------------------------
|
| DELETE /api/order-payments/admin/methods/:methodId
|
*/

export async function deactivatePaymentMethod(
  methodId: string | number
): Promise<PaymentActionResponse> {
  const response = await api.delete<PaymentActionResponse>(
    `/order-payments/admin/methods/${methodId}`
  );

  return response.data;
}
