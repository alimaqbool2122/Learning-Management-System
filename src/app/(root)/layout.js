// app/(root)/layout.js

import Header from "@/components/header/Header";
import Footer from "@/components/home/Footer";

export const metadata = {
  title: "E-tutor Learning Management System",
  description: "E-tutor Learning Management System",
};

export default function WebLayout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
