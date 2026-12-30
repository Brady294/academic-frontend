import axios from "@/lib/axios";

export interface DashboardStatOrder {
  id: number;
  title: string;
  subject: string;
  pages?: number | null;
  budget?: number | string | null;
  status: string;
  deadline: string;
  client_timezone?: string | null;
  pricing_status?: string | null;
  payment_claim_status?: "pending" | "approved" | "rejected" | null;
  payment_method?: string | null;
  payment_approved?: boolean;
  created_at?: string;
}

export interface DashboardResponse {
  totalOrders: number;
  activeOrders: number;
  completedOrders: number;
  pendingPayments: number;

  recentOrders: DashboardStatOrder[];

  upcomingDeadlines: DashboardStatOrder[];

  recentActivity: any[];

  notifications: any[];
}

const dashboardService = {
  async getDashboard(): Promise<DashboardResponse> {
    const response = await axios.get("/dashboard");

    return response.data;
  },
};

export default dashboardService;