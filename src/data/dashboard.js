import {
  CheckSquareIcon,
  PlayVideoIcon,
  TropyIcon,
  UsersIcon,
} from "@/components/svg/Icons";
import { assets } from "@/constants/assets";

export const dataItem = [
  {
    id: 1,
    label: "Enrolled Courses",
    count: "957",
    icons: <PlayVideoIcon width={32} height={32} />,
    bg: "bg-[#FFEEE8]",
    color: "text-[#FF6636]",
  },
  {
    id: 2,
    label: "Active Courses",
    count: "6",
    icons: <CheckSquareIcon />,
    bg: "bg-[#EBEBFF]",
    color: "text-[#564FFD]",
  },
  {
    id: 3,
    label: "Completed Courses",
    count: "951",
    icons: <TropyIcon width={32} height={32} />,
    bg: "bg-[#E1F7E3]",
    color: "text-[#23BD33]",
  },
  {
    id: 4,
    label: "Course Instructors",
    count: "241",
    icons: <UsersIcon width={32} height={32} />,
    bg: "bg-[#FFF2E5]",
    color: "text-[#FD8E1F]",
  },
];
// chat History
export const chatHistoryData = [
  {
    id: 1,
    image: assets.Instructor_1,
    name: "Jane Cooper",
    message: "Yeah sure, tell me zafor",
    time: "just now",
  },
  {
    id: 2,
    image: assets.Instructor_2,
    name: "Jenny Wilson",
    message: "Thank you so much, sir",
    time: "2 d",
  },
  {
    id: 3,
    image: assets.Instructor_3,
    name: "Marvin McKinney",
    message: "You're Welcome",
    time: "1 m",
  },
  {
    id: 4,
    image: assets.Instructor_4,
    name: "Eleanor Pena",
    message: "Thank you so much, sir",
    time: "1 m",
  },
  {
    id: 5,
    image: assets.Instructor_5,
    name: "Ronald Richards",
    message: "Sorry, I can't help you",
    time: "2 m",
  },
  {
    id: 6,
    image: assets.Instructor_1,
    name: "Kathryn Murphy",
    message: "new message",
    time: "2 m",
  },
  {
    id: 7,
    image: assets.Instructor_2,
    name: "Jacob Jones",
    message: "Thank you so much, sir",
    time: "6 m",
  },
  {
    id: 8,
    image: assets.Instructor_3,
    name: "Cameron Williamson",
    message: "It's okay, no problem brother, i will fix everhitn...",
    time: "6 m",
  },
  {
    id: 9,
    image: assets.Instructor_4,
    name: "Arlene McCoy",
    message: "Thank you so much, sir",
    time: "9 m",
  },
  {
    id: 10,
    image: assets.Instructor_5,
    name: "Dianne Russell",
    message: "You're Welcome",
    time: "9 m",
  },
];
