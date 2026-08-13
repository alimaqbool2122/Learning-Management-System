"use client";
import Image from "next/image";
import { assets } from "@/constants/assets";
import CourseTabs from "../common/CourseTabs";
import Description from "./Description";
import LecturesNotes from "./LecturesNotes";
import AttachFile from "./AttachFile";
import Comments from "./Comments";

const tabs = [
  {
    title: "Description",
    component: Description,
  },
  {
    title: "Lectures Notes",
    component: LecturesNotes,
  },
  {
    title: "Attach File",
    component: AttachFile,
    count: "01",
  },
  {
    title: "Comments",
    component: Comments,
    count: "01",
  },
];

const CourseVideo = () => {
  const courseVideo = "/images/courses/course-video.webm";
  const watchingInstructors = [
    { id: 1, src: assets.Instructor_1 },
    { id: 2, src: assets.Instructor_2 },
    { id: 3, src: assets.Instructor_3 },
    { id: 4, src: assets.Instructor_4 },
    { id: 5, src: assets.Instructor_5 },
  ];

  return (
    <div className="col-span-12 xl:col-span-7">
      {/* Course Video */}
      <div className="w-full">
        <video
          src={courseVideo}
          controls
          className="w-full aspect-video object-cover"
        />
      </div>
      {/* Course Details */}
      <div className="space-y-4 border-b border-[#E9EAF0] pb-5 pt-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          2. Sign up in Webflow
        </h2>
        <div className="flex flex-wrap sm:items-end sm:justify-between gap-3 sm:gap-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center -space-x-3">
              {watchingInstructors.map(({ id, src }) => (
                <div
                  key={id}
                  className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden shrink-0"
                >
                  <Image
                    src={src}
                    alt="watching instructor"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <h6 className="text-sm text-gray-900 font-semibold">512</h6>
              <span className="text-xs text-gray-600">Students watching</span>
            </div>
          </div>
          <ul className="flex items-center gap-6">
            <li>
              <span className="text-sm text-gray-600">Last updated:</span>{" "}
              <span className="text-sm text-gray-900 font-medium">
                Oct 26, 2020
              </span>
            </li>
            <li>
              <span className="text-sm text-gray-600">Comments:</span>{" "}
              <span className="text-sm text-gray-900 font-medium">154</span>
            </li>
          </ul>
        </div>
      </div>
      {/* course tabs */}
      <CourseTabs
        tabs={tabs}
        defaultTab="Description"
        tabsClassName="md:justify-start gap-3"
      />
    </div>
  );
};

export default CourseVideo;
