import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ChatBox from "@/components/chats/ChatBox";
import ChatSidebar from "@/components/chats/ChatSidebar";
import React from "react";

export default function Chats() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Chats" />
      <div className="h-[calc(100vh-150px)] overflow-hidden sm:h-[calc(100vh-174px)]">
        <div className="flex h-full flex-col gap-6 xl:flex-row xl:gap-5">
          <ChatSidebar />
          <ChatBox />
        </div>
      </div>
    </div>
  );
}
