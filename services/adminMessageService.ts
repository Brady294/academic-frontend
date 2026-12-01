
import api from "@/lib/axios";

export type AdminConversation = {
  id: number;
  student_id: number;
  subject: string | null;
  student_name?: string | null;
  student_email?: string | null;
  created_at: string;
  updated_at: string;
};

export type AdminMessage = {
  id: number;
  conversation_id: number;
  sender: string;
  message: string | null;
  attachment: string | null;
  created_at: string;
};

type ConversationsResponse = {
  success: boolean;
  conversations: AdminConversation[];
  error?: string;
};

type MessagesResponse = {
  success: boolean;
  conversation: AdminConversation;
  messages: AdminMessage[];
  error?: string;
};

type SendMessageResponse = {
  success: boolean;
  message: AdminMessage;
  error?: string;
};

/*
|--------------------------------------------------------------------------
| GET ADMIN CONVERSATIONS
|--------------------------------------------------------------------------
*/

export async function getAdminConversations(): Promise<AdminConversation[]> {
  const response = await api.get<ConversationsResponse>("/admin/messages");

  if (!response.data.success) {
    throw new Error("Unable to load conversations.");
  }

  return response.data.conversations || [];
}

/*
|--------------------------------------------------------------------------
| GET CONVERSATION MESSAGES
|--------------------------------------------------------------------------
*/

export async function getAdminMessages(
  conversationId: number
): Promise<AdminMessage[]> {
  const response = await api.get<MessagesResponse>(
    `/admin/messages/${conversationId}`
  );

  if (!response.data.success) {
    throw new Error("Unable to load conversation messages.");
  }

  return response.data.messages || [];
}

/*
|--------------------------------------------------------------------------
| SEND ADMIN MESSAGE
|--------------------------------------------------------------------------
*/

export async function sendAdminMessage(
  conversationId: number,
  message: string,
  attachment: string | null = null
): Promise<AdminMessage> {
  const response = await api.post<SendMessageResponse>(
    `/admin/messages/${conversationId}`,
    {
      message,
      attachment,
    }
  );

  if (!response.data.success || !response.data.message) {
    throw new Error("Unable to send message.");
  }

  return response.data.message;
}
