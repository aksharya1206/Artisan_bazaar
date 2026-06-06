import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, Sparkles } from "lucide-react";
import DashboardLayout from "../../components/dashboard/DashboardLayout.jsx";
import ChatSidebar from "../../components/chat/ChatSidebar.jsx";
import ChatWindow from "../../components/chat/ChatWindow.jsx";

const allConversations = {
  Artisan: [
    {
      title: "Connected Volunteers",
      items: [
        {
          id: "vol-anna",
          title: "Anna Patel",
          subtitle: "Project request: product photography",
          time: "2m ago",
          unread: 2,
          online: true,
          status: "Volunteer",
          tag: "Volunteer Partner",
          typingLabel: "Anna is typing...",
          avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop",
        },
        {
          id: "vol-raj",
          title: "Raj Singh",
          subtitle: "Ready to review your prototype samples",
          time: "15m ago",
          unread: 0,
          online: false,
          status: "Offline",
          tag: "Volunteer Partner",
          typingLabel: "Raj is typing...",
          avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
    {
      title: "Customer Inquiries",
      items: [
        {
          id: "cust-meera",
          title: "Meera Sharma",
          subtitle: "Question about order delivery",
          time: "8m ago",
          unread: 1,
          online: true,
          status: "Customer",
          tag: "Customer Inquiry",
          typingLabel: "Meera is typing...",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
    {
      title: "AI Assistant",
      items: [
        {
          id: "ai-assistant",
          title: "Artisan Bazaar Assistant",
          subtitle: "Ask for collaboration advice or messaging templates.",
          time: "1h ago",
          unread: 0,
          online: true,
          status: "Assistant",
          tag: "AI Chat",
          typingLabel: "Artisan Bazaar Assistant is preparing a reply...",
          avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
  ],
  Volunteer: [
    {
      title: "Connected Artisans",
      items: [
        {
          id: "art-sarita",
          title: "Sarita Joshi",
          subtitle: "Need help documenting pottery process",
          time: "3m ago",
          unread: 1,
          online: true,
          status: "Artisan",
          tag: "Artisan Collaboration",
          typingLabel: "Sarita is typing...",
          avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop",
        },
        {
          id: "art-kumar",
          title: "A. Kumar",
          subtitle: "Looking for campaign support",
          time: "18m ago",
          unread: 0,
          online: false,
          status: "Artisan",
          tag: "Artisan Collaboration",
          typingLabel: "A. Kumar is typing...",
          avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
    {
      title: "Collaboration Requests",
      items: [
        {
          id: "req-rina",
          title: "Rina S.",
          subtitle: "Request to join textile campaign",
          time: "12m ago",
          unread: 3,
          online: true,
          status: "New Request",
          tag: "Collaboration",
          typingLabel: "Rina is typing...",
          avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
    {
      title: "AI Assistant",
      items: [
        {
          id: "ai-volunteer",
          title: "Artisan Bazaar Assistant",
          subtitle: "Advice for volunteer workflows and messaging.",
          time: "2h ago",
          unread: 0,
          online: true,
          status: "Assistant",
          tag: "AI Chat",
          typingLabel: "Artisan Bazaar Assistant is preparing a reply...",
          avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
  ],
  Customer: [
    {
      title: "Artisan Chats",
      items: [
        {
          id: "art-kavita",
          title: "Kavita Devi",
          subtitle: "Product availability and customization",
          time: "5m ago",
          unread: 2,
          online: true,
          status: "Artisan",
          tag: "Artisan Support",
          typingLabel: "Kavita is typing...",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
    {
      title: "Order Discussions",
      items: [
        {
          id: "order-456",
          title: "Order #4567",
          subtitle: "Delivery details and tracking",
          time: "22m ago",
          unread: 0,
          online: false,
          status: "Order Support",
          tag: "Order Chat",
          typingLabel: "Order assistant is typing...",
          avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
    {
      title: "AI Assistant",
      items: [
        {
          id: "ai-customer",
          title: "Artisan Bazaar Assistant",
          subtitle: "Help with product questions and order status.",
          time: "30m ago",
          unread: 0,
          online: true,
          status: "Assistant",
          tag: "AI Chat",
          typingLabel: "Artisan Bazaar Assistant is preparing a reply...",
          avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=200&auto=format&fit=crop",
        },
      ],
    },
  ],
};

const defaultMessages = {
  "vol-anna": [
    { id: "m1", sender: "them", text: "Hi! I’d love to photograph your terracotta pieces this week.", time: "10:05 AM", read: true },
    { id: "m2", sender: "me", text: "That sounds great, Anna. Can you share your availability?", time: "10:08 AM", read: true },
  ],
  "vol-raj": [
    { id: "m1", sender: "them", text: "I reviewed the prototype and have suggestions.", time: "9:42 AM", read: true },
    { id: "m2", sender: "me", text: "Thank you, I’ll review them tonight.", time: "9:45 AM", read: true },
  ],
  "cust-meera": [
    { id: "m1", sender: "them", text: "Is the order ready for delivery?", time: "11:12 AM", read: false },
    { id: "m2", sender: "me", text: "Yes, I’ll share the tracking details shortly.", time: "11:14 AM", read: false },
  ],
  "ai-assistant": [
    { id: "m1", sender: "them", text: "Hi! Ask me anything about project collaboration.", time: "8:00 AM", read: true },
  ],
  "art-sarita": [
    { id: "m1", sender: "them", text: "Can you help me prepare the social media plan?", time: "10:22 AM", read: false },
  ],
  "art-kumar": [
    { id: "m1", sender: "them", text: "Would you like to join the launch event?", time: "8:55 AM", read: true },
    { id: "m2", sender: "me", text: "Yes, I can support the campaign visuals.", time: "9:01 AM", read: true },
  ],
  "req-rina": [
    { id: "m1", sender: "them", text: "I’d like you to join our Kutch weaving showcase.", time: "10:40 AM", read: false },
  ],
  "ai-volunteer": [
    { id: "m1", sender: "them", text: "I can suggest volunteer-specific project templates.", time: "7:20 AM", read: true },
  ],
  "art-kavita": [
    { id: "m1", sender: "them", text: "Do you have questions about block-printed cushions?", time: "12:05 PM", read: true },
    { id: "m2", sender: "me", text: "Yes, I’d like to confirm the fabric options.", time: "12:08 PM", read: false },
  ],
  "order-456": [
    { id: "m1", sender: "them", text: "Your order is expected to ship tomorrow.", time: "1:30 PM", read: true },
    { id: "m2", sender: "me", text: "Great, please send the tracking details when ready.", time: "1:32 PM", read: true },
  ],
  "ai-customer": [
    { id: "m1", sender: "them", text: "I can help you with artisan product details and delivery timelines.", time: "9:00 AM", read: true },
  ],
};

export default function Chat() {
  const [search, setSearch] = useState("");
  const [activeConversationId, setActiveConversationId] = useState("vol-anna");
  const [messages, setMessages] = useState(defaultMessages);
  const [inputValue, setInputValue] = useState("");
  const [typing, setTyping] = useState(false);
  const [showConversationList, setShowConversationList] = useState(true);

  const role = "Artisan";

  const conversations = useMemo(() => {
    const data = allConversations[role] || [];
    if (!search) return data;
    const query = search.toLowerCase();
    return data
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          item.title.toLowerCase().includes(query) ||
          item.subtitle.toLowerCase().includes(query) ||
          item.status.toLowerCase().includes(query)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [role, search]);

  const activeConversation = useMemo(() => {
    const all = conversations.flatMap((section) => section.items);
    return all.find((item) => item.id === activeConversationId) || all[0] || null;
  }, [activeConversationId, conversations]);

  useEffect(() => {
    if (activeConversation) {
      setActiveConversationId(activeConversation.id);
    }
  }, [role]);

  const handleConversationSelect = (id) => {
    setActiveConversationId(id);
    if (window.innerWidth < 1024) {
      setShowConversationList(false);
    }
  };

  const handleSend = () => {
    if (!activeConversation || !inputValue.trim()) return;
    const nextMessage = {
      id: `${activeConversation.id}-${Date.now()}`,
      sender: "me",
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };

    setMessages((current) => ({
      ...current,
      [activeConversation.id]: [...(current[activeConversation.id] || []), nextMessage],
    }));
    setInputValue("");
    setTyping(true);
    window.setTimeout(() => setTyping(false), 1200);
  };

  const handleUpload = (filename) => {
    if (!activeConversation) return;
    const attachmentMessage = {
      id: `${activeConversation.id}-attach-${Date.now()}`,
      sender: "me",
      text: "Shared a file",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
      attachment: filename,
    };

    setMessages((current) => ({
      ...current,
      [activeConversation.id]: [...(current[activeConversation.id] || []), attachmentMessage],
    }));
  };

  return (
    <DashboardLayout>
      <div className="flex h-full min-h-[calc(100vh-6rem)] flex-col gap-6">
        <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">Chat Module</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-950">Artisan Bazaar Messaging</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                A professional full-screen chat experience within the Artisan Bazaar dashboard.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 rounded-full bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-sm shadow-emerald-200/40">
              <Sparkles size={18} />
              {role} view
            </div>
          </div>
        </section>

        <div className="grid flex-1 gap-6 xl:grid-cols-[1.05fr_1.35fr]">
          <ChatSidebar
            conversations={conversations}
            activeConversationId={activeConversation?.id}
            onSelect={handleConversationSelect}
            searchQuery={search}
            onSearch={setSearch}
            className={`${showConversationList ? "block" : "hidden"} lg:block h-full`}
          />

          <div className={`${showConversationList ? "hidden" : "block"} lg:block`}>
            <ChatWindow
              conversation={activeConversation}
              messages={messages[activeConversation?.id] || []}
              onSend={handleSend}
              onUpload={handleUpload}
              inputValue={inputValue}
              setInputValue={setInputValue}
              isTyping={typing}
              onBack={() => setShowConversationList(true)}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
