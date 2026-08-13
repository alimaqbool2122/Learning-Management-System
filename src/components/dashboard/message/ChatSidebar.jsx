"use client";
import { useState } from "react";
import {
  CrossIcon,
  MagnifyingGlassIcon,
  PlusIcon,
} from "@/components/svg/Icons";
import { chatHistoryData } from "@/data/dashboard";
import Image from "next/image";
import NewMessageModal from "./NewMessageModal";

const ChatSidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const [openMessageModal, setOpenMessageModal] = useState(false);
  return (
    <>
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 xl:hidden transition-opacity duration-300"
        />
      )}

      <div
        className={`
          border border-[#E9EAF0] space-y-4 bg-white
          fixed top-0 left-0 bottom-0 z-50 w-90 max-w-[85vw] h-full overflow-y-auto transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          xl:static xl:z-auto xl:w-auto xl:max-w-none xl:h-auto xl:shadow-none xl:translate-x-0 xl:col-span-4 xl:block
        `}
      >
        {/* Header */}
        <div className="p-4 md:p-6 pb-0! space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg text-gray-900 font-semibold">Message</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setOpenMessageModal(true)}
                className="flex items-center gap-2 bg-[#EBEBFF] px-4 h-10 text-sm text-[#564FFD] font-semibold duration-500 ease-in-out hover:bg-[#FF6636] hover:text-white cursor-pointer"
              >
                <PlusIcon />
                Compose
              </button>
              {/* Mobile Close Button */}
              {setIsSidebarOpen && (
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="xl:hidden size-10 grid place-items-center text-gray-500 hover:text-gray-900 cursor-pointer"
                >
                  <CrossIcon />
                </button>
              )}
            </div>
          </div>
          {/* search */}
          <form className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full h-12 px-4.5 pl-13 text-base text-gray-500 placeholder:text-base border border-[#E9EAF0] outline-[#FF6636]"
            />
            <button className="absolute top-1/2 left-4.5 -translate-y-1/2 text-gray-900">
              <MagnifyingGlassIcon />
            </button>
          </form>
        </div>
        {/* Chat History */}
        <ul className="h-165 overflow-y-auto scroll-width pb-4">
          {chatHistoryData.map((chat) => (
            <li
              key={chat.id}
              onClick={() => setIsSidebarOpen && setIsSidebarOpen(false)}
              className="flex items-center gap-4 px-3.5 md:px-6 py-3 duration-500 ease-in-out hover:bg-[#FFDDD1] cursor-pointer"
            >
              <div className="relative">
                <div className="relative w-12 h-12 overflow-hidden shrink-0">
                  <Image
                    src={chat.image}
                    alt={chat.name}
                    fill
                    className="rounded-full"
                  />
                </div>
                <div className="absolute bottom-0.5 right-0 size-2.5 bg-[#23BD33] border-2 border-white rounded-full"></div>
              </div>
              <div className="w-full flex items-center justify-between">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                    {chat.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-1">
                    {chat.message}
                  </p>
                </div>
                <span className="text-sm text-gray-600">{chat.time}</span>
              </div>
            </li>
          ))}
        </ul>
        <NewMessageModal
          openMessageModal={openMessageModal}
          setOpenMessageModal={setOpenMessageModal}
        />
      </div>
    </>
  );
};

export default ChatSidebar;
