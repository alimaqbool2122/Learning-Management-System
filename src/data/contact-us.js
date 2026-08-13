import {
  EnvelopeIcon,
  MapTrifoldIcon,
  PhoneCallIcon,
} from "@/components/svg/Icons";
import { assets } from "@/constants/assets";

// contact banner.
export const contactBanner = {
  title: "Connect with us",
  description:
    "Want to chat? We’d love to hear from you! Get in touch with our Customer Success Team to inquire about speaking events, advertising rates, or just say hello.",
};

// contact branches
export const contactBranches = [
  {
    id: 1,
    image: assets.branch_1,
    location: "Los Angeles, California",
    address: "1702 Olympic Boulevard Santa Monica, CA 90404",
    branch: "mAIN BRANCHE",
  },
  {
    id: 2,
    image: assets.branch_2,
    location: "Tokyo, Japan",
    address: "901 N Pitt Str., Suite 170 Tokyo, VA 22314, Japan",
  },
  {
    id: 3,
    image: assets.branch_3,
    location: "Moscow, Russia",
    address: "Anjeliersstraat 470H, 1015 NL Moscow, Russia",
  },
  {
    id: 4,
    image: assets.branch_4,
    location: "Mumbai, India",
    address: "36 East 20th St, 6th Floor Mumbai, India",
  },
];

// contact from
export const contactForm = {
  title: "Contact Us",
  description:
    "Will you be in Los Angeles or any other branches any time soon? Stop by the office! We'd love to meet.",
  form: [
    {
      label: "Address",
      text: "1702 Olympic Boulevard\nSanta Monica, CA 90404",
      icon: <MapTrifoldIcon width={32} height={32} />,
      color: "text-[#564FFD]",
      bg: "bg-[#1089ff1a]",
    },
    {
      label: "Phone",
      text: "(480) 555-0103\n(219) 555-0114",
      icon: <PhoneCallIcon width={32} height={32} />,
      color: "text-[#ff7a1a]",
      bg: "bg-[#E1F7E3]",
    },
    {
      label: "Email address",
      text: "help.eduguard@gmail.com\ncareer.eduguard@gamil.com",
      icon: <EnvelopeIcon width={32} height={32} />,
      color: "text-[#00af91]",
      bg: "bg-[#1089ff1a]",
    },
  ],
};
