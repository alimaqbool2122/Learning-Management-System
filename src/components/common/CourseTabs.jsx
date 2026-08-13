"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const tabVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -15,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

const CourseTabs = ({ tabs = [], defaultTab, className, tabsClassName }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.title);

  const ActiveComponent = tabs.find(
    (tab) => tab.title === activeTab,
  )?.component;

  return (
    <div className={className}>
      <div
        className={cn(
          "flex flex-col md:flex-row items-center justify-center md:justify-between border-b border-[#E9EAF0] relative",
          tabsClassName,
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.title}
            onClick={() => setActiveTab(tab.title)}
            className={cn(
              "relative py-3 md:py-4 px-5 w-full md:w-auto text-base font-medium uppercase cursor-pointer transition-colors duration-300",
              activeTab === tab.title
                ? "text-gray-900"
                : "text-gray-700 hover:text-gray-900",
            )}
          >
            {tab.title}

            {tab.count ? (
              <span className="ml-3 px-1.5 py-1 bg-[#FFEEE8] text-[#FF6636] text-xs font-medium text-center">
                {tab.count}
              </span>
            ) : null}

            {activeTab === tab.title && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FA8232]"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="pt-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {ActiveComponent && <ActiveComponent />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CourseTabs;
