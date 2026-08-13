import Banner from "@/components/home/Banner";
import Categories from "@/components/home/Categories";
import FeaturedCourse from "@/components/home/FeaturedCourse";
import Influencer from "@/components/home/Influencer";
import RecentlyCourse from "@/components/home/RecentlyCourse";
import SellingCourse from "@/components/home/SellingCourse";
import StartLearning from "@/components/home/StartLearning";
import TopInstructor from "@/components/home/TopInstructor";
import TrustedCompanies from "@/components/home/TrustedCompanies";

export default function Home() {
  return (
    <>
      <Banner />
      <Categories />
      <SellingCourse />
      <FeaturedCourse />
      <RecentlyCourse />
      <Influencer />
      <TopInstructor />
      <TrustedCompanies />
      <StartLearning />
    </>
  );
}
