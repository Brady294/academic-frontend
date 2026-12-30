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

export interface Order {
  id: number;
  user_id: number;

  title: string;
  subject: string;
  service_type: string;
  academic_level: string;

  pages: number;
  spacing: string;
  citation_style: string;

  /**
   * Deadline stored by the backend.
   *
   * The deadline should represent an absolute point in time
   * (preferably an ISO timestamp).
   */
  deadline: string;

  /**
   * IANA timezone selected or detected when the order
   * was created.
   *
   * Examples:
   * Africa/Nairobi
   * America/New_York
   * Europe/London
   * Asia/Dubai
   */
  timezone: string | null;

  /**
   * Client timezone saved when the order was created.
   */
  client_timezone?: string | null;

  instructions: string;

  /**
   * Automatically calculated price in USD for normal orders.
   *
   * Technical/programming orders may have no price yet,
   * because the admin must review them first.
   */
  budget: number | null;

  /**
   * Indicates whether the order still requires admin pricing.
   */
  pricing_status?: string | null;

  /**
   * Latest payment claim status, when payment information
   * has been included in the order response.
   */
  payment_claim_status?: "pending" | "approved" | "rejected" | null;

  payment_method?: string | null;

  /**
   * True only after an admin has approved a payment claim.
   */
  payment_approved?: boolean;

  /**
   * Payment claims returned by the admin order detail endpoint.
   */
  payment_claims?: PaymentClaim[];

  status: string;

  created_at: string;
  updated_at: string;
}