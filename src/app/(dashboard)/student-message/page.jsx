"use client";
import { useState } from "react";
import ChatSidebar from "@/components/dashboard/message/ChatSidebar";
import ChatWindow from "@/components/dashboard/message/ChatWindow";

const MessagePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="container pb-12 lg:pb-20">
      <div className="grid grid-cols-12 gap-6 sm:-mx-3">
        <ChatSidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
        <ChatWindow
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />
      </div>
    </div>
  );
};

export default MessagePage;
