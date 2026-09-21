import Cart from "@/components/course-detail/Cart";
import CourseDetails from "@/components/course-detail/CourseDetails";
import RelatedCourse from "@/components/course-detail/RelatedCourse";

const CourseDetailPage = async ({ params }) => {
  const { id } = await params;

  return (
    <div className="pt-12 xl:pt-19">
      <div className="bg-[#F5F7FA] w-full h-95" />
      <div className="container">
        <div className="grid grid-cols-12 xl:gap-6 -mt-77">
          <CourseDetails />
          <Cart />
        </div>
      </div>
      <RelatedCourse courseId={id} />
    </div>
  );
};

export default CourseDetailPage;
