// app/(Dashboard)/layout.js

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import Header from "@/components/header/Header";
import Footer from "@/components/home/Footer";

export const metadata = {
  title: "E-tutor Learning Management System",
  description: "E-tutor Learning Management System",
};

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 pt-19">
        <DashboardHeader />
        {children}
      </main>
      <Footer />
    </div>
  );
}
