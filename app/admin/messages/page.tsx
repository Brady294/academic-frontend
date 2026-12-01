
"use client";

import {
  ArrowLeft,
  Loader2,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
  User,
  X,
  AlertCircle,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  getAdminConversations,
  getAdminMessages,
  sendAdminMessage,
  type AdminConversation,
  type AdminMessage,
} from "@/services/adminMessageService";

function formatDate(value: string) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function getDisplayName(conversation: AdminConversation) {
  return (
    conversation.student_name ||
    `Student #${conversation.student_id}`
  );
}

function getErrorMessage(error: unknown) {
  const err = error as {
    response?: { data?: { error?: string; message?: string } };
    message?: string;
  };

  return (
    err.response?.data?.error ||
    err.response?.data?.message ||
    err.message ||
    "Something went wrong. Please try again."
  );
}

export default function AdminMessagesPage() {
  const [conversations, setConversations] = useState<AdminConversation[]>([]);
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [selectedConversation, setSelectedConversation] =
    useState<AdminConversation | null>(null);

  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  /*
  |--------------------------------------------------------------------------
  | LOAD CONVERSATIONS
  |--------------------------------------------------------------------------
  */

  const loadConversations = useCallback(async (showRefresh = false) => {
    if (showRefresh) {
      setRefreshing(true);
    } else {
      setLoadingConversations(true);
    }

    setError("");

    try {
      const data = await getAdminConversations();

      setConversations(data);

      setSelectedConversation((current) => {
        if (!current) {
          return data[0] || null;
        }

        const updated = data.find((item) => item.id === current.id);

        return updated || data[0] || null;
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoadingConversations(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  /*
  |--------------------------------------------------------------------------
  | LOAD SELECTED CONVERSATION MESSAGES
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!selectedConversation) {
      setMessages([]);
      setLoadingMessages(false);
      return;
    }

    let cancelled = false;

    async function loadMessages() {
      setLoadingMessages(true);
      setError("");
      setMessages([]);

      try {
        const data = await getAdminMessages(selectedConversation!.id);

        if (!cancelled) {
          setMessages(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err));
          setMessages([]);
        }
      } finally {
        if (!cancelled) {
          setLoadingMessages(false);
        }
      }
    }

    loadMessages();

    return () => {
      cancelled = true;
    };
  }, [selectedConversation?.id]);

  /*
  |--------------------------------------------------------------------------
  | SCROLL TO LATEST MESSAGE
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  /*
  |--------------------------------------------------------------------------
  | SEND MESSAGE
  |--------------------------------------------------------------------------
  */

  const handleSendMessage = async () => {
    if (!selectedConversation || !message.trim() || sending) {
      return;
    }

    const conversationId = selectedConversation.id;
    const messageText = message.trim();

    try {
      setSending(true);
      setError("");

      const newMessage = await sendAdminMessage(
        conversationId,
        messageText
      );

      setMessages((current) => [...current, newMessage]);
      setMessage("");

      // Refresh the conversation list so the latest conversation
      // moves to the correct position.
      const updatedConversations = await getAdminConversations();

      setConversations(updatedConversations);

      const updatedSelected = updatedConversations.find(
        (item) => item.id === conversationId
      );

      if (updatedSelected) {
        setSelectedConversation(updatedSelected);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | ENTER KEY
  |--------------------------------------------------------------------------
  */

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  /*
  |--------------------------------------------------------------------------
  | FILTER CONVERSATIONS
  |--------------------------------------------------------------------------
  */

  const filteredConversations = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return conversations;

    return conversations.filter((conversation) => {
      const name = getDisplayName(conversation).toLowerCase();
      const email = (conversation.student_email || "").toLowerCase();
      const subject = (conversation.subject || "").toLowerCase();
      const id = String(conversation.id);

      return (
        name.includes(query) ||
        email.includes(query) ||
        subject.includes(query) ||
        id.includes(query)
      );
    });
  }, [conversations, search]);

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MessageSquare size={16} />
            <span>Communication</span>
            <span>/</span>
            <span className="text-slate-700">Messages</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Messages
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View and respond to student conversations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadConversations(true)}
          disabled={refreshing || loadingConversations}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div className="flex-1">{error}</div>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
            className="rounded p-1 hover:bg-red-100"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Main messaging interface */}
      <section className="grid min-h-[650px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[330px_minmax(0,1fr)]">
        {/* Conversation list */}
        <aside
          className={`border-r border-slate-200 ${
            selectedConversation ? "hidden lg:block" : "block"
          }`}
        >
          <div className="border-b border-slate-100 px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900">
                  Conversations
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {conversations.length} conversations
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                <MessageSquare size={17} className="text-blue-600" />
              </div>
            </div>

            <div className="relative mt-4">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
              />
            </div>
          </div>

          <div className="max-h-[650px] overflow-y-auto">
            {loadingConversations ? (
              <div className="flex min-h-[250px] items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              </div>
            ) : filteredConversations.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <MessageSquare className="mx-auto h-8 w-8 text-slate-300" />

                <p className="mt-3 text-sm font-semibold text-slate-700">
                  {search ? "No matching conversations" : "No conversations"}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {search
                    ? "Try another search term."
                    : "Student conversations will appear here."}
                </p>
              </div>
            ) : (
              filteredConversations.map((conversation) => {
                const active =
                  selectedConversation?.id === conversation.id;

                return (
                  <button
                    key={conversation.id}
                    type="button"
                    onClick={() => setSelectedConversation(conversation)}
                    className={`w-full border-b border-slate-100 px-5 py-4 text-left transition ${
                      active ? "bg-blue-50" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          active ? "bg-blue-600" : "bg-slate-100"
                        }`}
                      >
                        <User
                          size={17}
                          className={active ? "text-white" : "text-slate-500"}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {getDisplayName(conversation)}
                          </p>

                          <span className="shrink-0 text-[10px] text-slate-400">
                            {formatDate(conversation.updated_at)}
                          </span>
                        </div>

                        <p className="mt-1 truncate text-xs text-slate-500">
                          {conversation.subject || "No subject"}
                        </p>

                        {conversation.student_email && (
                          <p className="mt-1 truncate text-[10px] text-slate-400">
                            {conversation.student_email}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Chat area */}
        <section
          className={`flex min-h-[650px] min-w-0 flex-col ${
            selectedConversation ? "flex" : "hidden lg:flex"
          }`}
        >
          {!selectedConversation ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                <MessageSquare size={28} className="text-blue-600" />
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-800">
                Select a conversation
              </h2>

              <p className="mt-1 max-w-sm text-sm text-slate-400">
                Select a student conversation to view and reply to messages.
              </p>
            </div>
          ) : (
            <>
              {/* Chat header */}
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
                <button
                  type="button"
                  onClick={() => setSelectedConversation(null)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                  aria-label="Back to conversations"
                >
                  <ArrowLeft size={20} />
                </button>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                  <User size={19} className="text-blue-600" />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-slate-900">
                    {getDisplayName(selectedConversation)}
                  </h2>

                  <p className="truncate text-xs text-slate-500">
                    {selectedConversation.subject || "No subject"}
                  </p>

                  {selectedConversation.student_email && (
                    <p className="truncate text-xs text-slate-400">
                      {selectedConversation.student_email}
                    </p>
                  )}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/60 p-4 sm:p-5">
                {loadingMessages ? (
                  <div className="flex min-h-[300px] items-center justify-center">
                    <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex min-h-[300px] items-center justify-center text-center">
                    <div>
                      <MessageSquare className="mx-auto h-8 w-8 text-slate-300" />

                      <p className="mt-3 text-sm font-semibold text-slate-600">
                        No messages yet
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Send the first message to this student.
                      </p>
                    </div>
                  </div>
                ) : (
                  messages.map((item: AdminMessage) => {
                    const isAdmin = item.sender === "admin";

                    return (
                      <div
                        key={item.id}
                        className={`flex ${
                          isAdmin ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div className="max-w-[85%] md:max-w-[65%]">
                          {item.message && (
                            <div
                              className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                                isAdmin
                                  ? "rounded-br-md bg-blue-600 text-white"
                                  : "rounded-bl-md bg-white text-slate-700 shadow-sm"
                              }`}
                            >
                              {item.message}
                            </div>
                          )}

                          {item.attachment && (
                            <a
                              href={item.attachment}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`mt-2 block break-all rounded-xl border px-3 py-2 text-xs font-medium underline ${
                                isAdmin
                                  ? "border-blue-200 bg-blue-50 text-blue-700"
                                  : "border-slate-200 bg-white text-blue-600"
                              }`}
                            >
                              View attachment
                            </a>
                          )}

                          <p
                            className={`mt-1 text-[10px] text-slate-400 ${
                              isAdmin ? "text-right" : "text-left"
                            }`}
                          >
                            {formatDate(item.created_at)}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Message composer */}
              <div className="border-t border-slate-100 bg-white p-4">
                <div className="flex items-end gap-3">
                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={handleKeyDown}
                    rows={2}
                    placeholder="Type your message..."
                    className="min-h-[52px] flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={handleSendMessage}
                    disabled={sending || !message.trim() || loadingMessages}
                    className="flex h-[52px] items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {sending ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <Send size={17} />
                    )}

                    <span className="hidden sm:inline">Send</span>
                  </button>
                </div>

                <p className="mt-2 text-[10px] text-slate-400">
                  Press Enter to send. Shift + Enter for a new line.
                </p>
              </div>
            </>
          )}
        </section>
      </section>
    </div>
  );
}
