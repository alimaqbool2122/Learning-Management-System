import {
  ClockIcon,
  DocumentIcon,
  FolderIcon,
  PlayCircleIcon,
  PlayIcon,
  ChartIcon,
  DollarIcon,
  EnvelopeIcon,
  FacebookIcon,
  MonitorIcon,
  NotebookIcon,
  NotepadIcon,
  StackIcon,
  TropyIcon,
  TwitterIcon,
  UsersIcon,
  WhatsappIcon,
  InstragarmIcon,
  YoutubeIcon,
} from "@/components/svg/Icons";
import { assets } from "@/constants/assets";

export const curriculum = [
  { id: 1, title: "6 Sections", icon: <FolderIcon /> },
  { id: 2, title: "202 lectures", icon: <PlayCircleIcon /> },
  { id: 3, title: "19h 37m", icon: <ClockIcon width={20} height={20} /> },
];

// curricum accordin data
export const curriculumData = [
  {
    title: "Getting Started",
    total_lectures: "4 lectures",
    lecture_time: "51m",
    playIcon: <PlayCircleIcon />,
    clockIcon: <ClockIcon width={20} height={20} />,
    course_Content: [
      {
        icon: <PlayIcon />,
        title: "What's is Webflow?",
        duration: "07:31",
      },
      {
        icon: <PlayIcon />,
        title: "Sign up in Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Webflow Terms & Conditions",
        duration: "5.3 MB",
      },
      {
        icon: <PlayIcon />,
        title: "Teaser of Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Practice Project",
        duration: "5.3 MB",
      },
    ],
  },
  {
    title: "Secret of Good Design",
    total_lectures: "52 lectures",
    lecture_time: "5h 49m",
    playIcon: <PlayCircleIcon />,
    clockIcon: <ClockIcon width={20} height={20} />,
    course_Content: [
      {
        icon: <PlayIcon />,
        title: "What's is Webflow?",
        duration: "07:31",
      },
      {
        icon: <PlayIcon />,
        title: "Sign up in Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Webflow Terms & Conditions",
        duration: "5.3 MB",
      },
      {
        icon: <PlayIcon />,
        title: "Teaser of Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Practice Project",
        duration: "5.3 MB",
      },
    ],
  },
  {
    title: "Practice Design Like an Artist",
    total_lectures: "43 lectures",
    lecture_time: "53m",
    playIcon: <PlayCircleIcon />,
    clockIcon: <ClockIcon width={20} height={20} />,
    course_Content: [
      {
        icon: <PlayIcon />,
        title: "What's is Webflow?",
        duration: "07:31",
      },
      {
        icon: <PlayIcon />,
        title: "Sign up in Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Webflow Terms & Conditions",
        duration: "5.3 MB",
      },
      {
        icon: <PlayIcon />,
        title: "Teaser of Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Practice Project",
        duration: "5.3 MB",
      },
    ],
  },
  {
    title: "Web Development (webflow)",
    total_lectures: "137 lectures",
    lecture_time: "10h 6m",
    playIcon: <PlayCircleIcon />,
    clockIcon: <ClockIcon width={20} height={20} />,
    course_Content: [
      {
        icon: <PlayIcon />,
        title: "What's is Webflow?",
        duration: "07:31",
      },
      {
        icon: <PlayIcon />,
        title: "Sign up in Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Webflow Terms & Conditions",
        duration: "5.3 MB",
      },
      {
        icon: <PlayIcon />,
        title: "Teaser of Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Practice Project",
        duration: "5.3 MB",
      },
    ],
  },
  {
    title: "Secrets of Making Money Freelancing",
    total_lectures: "21 lectures",
    lecture_time: "38m",
    playIcon: <PlayCircleIcon />,
    clockIcon: <ClockIcon width={20} height={20} />,
    course_Content: [
      {
        icon: <PlayIcon />,
        title: "What's is Webflow?",
        duration: "07:31",
      },
      {
        icon: <PlayIcon />,
        title: "Sign up in Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Webflow Terms & Conditions",
        duration: "5.3 MB",
      },
      {
        icon: <PlayIcon />,
        title: "Teaser of Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Practice Project",
        duration: "5.3 MB",
      },
    ],
  },
  {
    title: "Advanced",
    total_lectures: "39 lectures",
    lecture_time: "91m",
    playIcon: <PlayCircleIcon />,
    clockIcon: <ClockIcon width={20} height={20} />,
    course_Content: [
      {
        icon: <PlayIcon />,
        title: "What's is Webflow?",
        duration: "07:31",
      },
      {
        icon: <PlayIcon />,
        title: "Sign up in Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Webflow Terms & Conditions",
        duration: "5.3 MB",
      },
      {
        icon: <PlayIcon />,
        title: "Teaser of Webflow",
        duration: "07:31",
      },
      {
        icon: <DocumentIcon />,
        title: "Practice Project",
        duration: "5.3 MB",
      },
    ],
  },
];
// dummy reviews
export const reviews = [
  {
    id: 1,
    image: assets.Instructor_1,
    name: "Guy Hawkins",
    time: "1 week ago",
    rating: 5,
    review:
      "I appreciate the precise short videos (10 mins or less each) because overly long videos tend to make me lose focus. The instructor is very knowledgeable in Web Design and it shows as he shares his knowledge. These were my best 6 months of training. Thanks, Vako.",
  },
  {
    id: 2,
    image: assets.Instructor_2,
    name: "Dianne Russell",
    time: "51 mins ago",
    rating: 5,
    review:
      "This course is just amazing! has great course content, the best practices, and a lot of real-world knowledge. I love the way of giving examples, the best tips by the instructor which are pretty interesting, fun and knowledgable and I was never getting bored throughout the course. This course meets more than my expectation and, I made the best investment of time to learn and practice what I am passionate about. Thank you so much to our excellent instructor Vako!! Highly recommend this course! Take the next step.",
  },
  {
    id: 3,
    image: assets.Instructor_3,
    name: "Bessie Cooper",
    time: "6 hours ago",
    rating: 5,
    review:
      "Webflow course was good, it coves design secrtes, and to build responsive web pages, blog, and some more tricks and tips about webflow. I enjoyed the course and it helped me to add web development skills related to webflow in my toolbox. Thank you Vako.",
  },
  {
    id: 4,
    image: assets.Instructor_4,
    name: "Eleanor Pena",
    time: "1 days ago",
    rating: 5,
    review:
      "I appreciate the precise short videos (10 mins or less each) because overly long videos tend to make me lose focus. The instructor is very knowledgeable in Web Design and it shows as he shares his knowledge. These were my best 6 months of training. Thanks, Vako.",
  },
  {
    id: 5,
    image: assets.Instructor_5,
    name: "Ralph Edwards",
    time: "2 days ago",
    rating: 5,
    review:
      "GREAT Course! Instructor was very descriptive and professional. I learned a TON that is going to apply immediately to real life work. Thanks so much, cant wait for the next one!",
  },
  {
    id: 6,
    image: assets.Photo,
    name: "Arlene McCoy",
    time: "1 week ago",
    rating: 5,
    review:
      "This should be one of the best course I ever made about UXUI in Udemy. Highly recommend to those who is new to UXUI and want to become UXUI freelancer!",
  },
  {
    id: 7,
    image: assets.Instructor_1,
    name: "Guy Hawkins",
    time: "1 week ago",
    rating: 5,
    review:
      "I appreciate the precise short videos (10 mins or less each) because overly long videos tend to make me lose focus. The instructor is very knowledgeable in Web Design and it shows as he shares his knowledge. These were my best 6 months of training. Thanks, Vako.",
  },
  {
    id: 8,
    image: assets.Instructor_2,
    name: "Dianne Russell",
    time: "51 mins ago",
    rating: 4,
    review:
      "This course is just amazing! has great course content, the best practices, and a lot of real-world knowledge. I love the way of giving examples, the best tips by the instructor which are pretty interesting, fun and knowledgable and I was never getting bored throughout the course. This course meets more than my expectation and, I made the best investment of time to learn and practice what I am passionate about. Thank you so much to our excellent instructor Vako!! Highly recommend this course! Take the next step.",
  },
  {
    id: 9,
    image: assets.Instructor_3,
    name: "Bessie Cooper",
    time: "6 hours ago",
    rating: 4,
    review:
      "Webflow course was good, it coves design secrtes, and to build responsive web pages, blog, and some more tricks and tips about webflow. I enjoyed the course and it helped me to add web development skills related to webflow in my toolbox. Thank you Vako.",
  },
  {
    id: 10,
    image: assets.Instructor_4,
    name: "Eleanor Pena",
    time: "1 days ago",
    rating: 3,
    review:
      "I appreciate the precise short videos (10 mins or less each) because overly long videos tend to make me lose focus. The instructor is very knowledgeable in Web Design and it shows as he shares his knowledge. These were my best 6 months of training. Thanks, Vako.",
  },
  {
    id: 11,
    image: assets.Instructor_5,
    name: "Ralph Edwards",
    time: "2 days ago",
    rating: 2,
    review:
      "GREAT Course! Instructor was very descriptive and professional. I learned a TON that is going to apply immediately to real life work. Thanks so much, cant wait for the next one!",
  },
  {
    id: 12,
    image: assets.Photo,
    name: "Arlene McCoy",
    time: "1 week ago",
    rating: 1,
    review:
      "This should be one of the best course I ever made about UXUI in Udemy. Highly recommend to those who is new to UXUI and want to become UXUI freelancer!",
  },
];
// course details
export const courseDetails = [
  {
    icon: <ClockIcon width={24} height={24} />,
    title: "Course Duration",
    description: "6 Month",
  },
  {
    icon: <ChartIcon width={24} height={24} />,
    title: "Course Level",
    description: "Beginner",
  },
  {
    icon: <UsersIcon />,
    title: "Students Enrolled",
    description: "69,419,618",
  },
  {
    icon: <NotebookIcon />,
    title: "Language",
    description: "Mandarin",
  },
  {
    icon: <NotepadIcon />,
    title: "Subtittle Language",
    description: "English",
  },
];
// course includes
export const courseIncludes = [
  {
    icon: <ClockIcon width={24} height={24} />,
    title: "Lifetime access",
  },
  {
    icon: <DollarIcon />,
    title: "30-days money-back guarantee",
  },
  {
    icon: <NotebookIcon />,
    title: "Free exercises file & downloadable resources",
  },
  {
    icon: <TropyIcon />,
    title: "Shareable certificate of completion",
  },
  {
    icon: <MonitorIcon />,
    title: "Access on mobile , tablet and TV",
  },
  {
    icon: <NotepadIcon />,
    title: "English subtitles",
  },
  {
    icon: <StackIcon />,
    title: "100% online course",
  },
];
// share links
export const socialLink = [
  { id: 1, icon: <FacebookIcon /> },
  { id: 4, icon: <TwitterIcon /> },
  { id: 5, icon: <EnvelopeIcon /> },
  { id: 6, icon: <WhatsappIcon /> },
];

export const instructorlLink = [
  { id: 1, icon: <FacebookIcon /> },
  { id: 2, icon: <TwitterIcon /> },
  { id: 3, icon: <InstragarmIcon /> },
  { id: 4, icon: <YoutubeIcon /> },
  { id: 5, icon: <WhatsappIcon /> },

];