"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Curriculum from "./Curriculum";
import Overview from "./Overview";
import Instructor from "./Instructor";
import Review from "./Review";

const tabs = ["Overview", "Curriculum", "Instructor", "Review"];

const tabVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.3, ease: "easeIn" } },
};

const tabComponents = {
  Overview: Overview,
  Curriculum: Curriculum,
  Instructor: Instructor,
  Review: Review,
};

const ProductTabs = () => {
  const [activeTab, setActiveTab] = useState("Overview");
  const ActiveComponent = tabComponents[activeTab];

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-center md:justify-between border-b border-[#E9EAF0] relative">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "relative py-3 md:py-4 px-5 w-full md:w-auto text-base font-medium uppercase cursor-pointer transition-colors duration-300",
              activeTab === tab
                ? "text-gray-900"
                : "text-gray-700 hover:text-gray-900",
            )}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FA8232]"
                initial={false}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="pt-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default ProductTabs;
