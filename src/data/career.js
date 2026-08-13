import {
  ArmchairIcon,
  BriefcaseIcon,
  ChartBarHorizontalIcon,
  CheckIcon,
  ClipboardTextIcon,
  CreditCardIcon,
  ForkKnifeIcon,
  GiftIcon,
  HandshakeIcon,
  MapPinLineIcon,
  TrophyIcon,
} from "@/components/svg/Icons";
// career page banner.
export const careerBanner = {
  title: "Join the most incredible & creative team.",
  description:
    "Proin gravida enim augue, dapibus ultrices eros feugiat et. Pellentesque bibendum orci felis, sit amet efficitur felis lacinia ac. Mauris gravida justo ac nunc consectetur.",
};

// carrer team
export const careerTeam = {
  title: "Why you will join our team",
  description:
    "Quisque leo leo, suscipit sed arcu sit amet, iaculis feugiat felis. Vestibulum non consectetur tortor. Morbi at orci vehicula, vehicula mi ut, vestibulum odio. ",
  teamMembers: [
    {
      id: 1,
      title: "Ut justo ligula, vehicula sed egestas vel.",
      description:
        "Quisque leo leo, suscipit sed arcu sit amet, iaculis feugiat felis. Vestibulum non consectetur tortor. Morbi at orci vehicula, vehicula mi ut, vestibulum odio.",
      icon: <CheckIcon width={20} height={20} />,
    },
    {
      id: 2,
      title: "Aenean vitae leo leo praesent ullamcorper ac.",
      description:
        "Aenean vitae leo leo. Praesent ullamcorper ac libero et mattis. Aenean vel erat at neque viverra feugiat.",
      icon: <CheckIcon width={20} height={20} />,
    },
  ],
};

// career benefits
export const careerBenefits = {
  title: "Our Perks & Benefits",
  benefits: [
    {
      id: 1,
      title: "Healthy Food & Snacks",
      icon: <ForkKnifeIcon />,
      bg: "bg-[#FFEEE8]",
      color: "text-[#FF6636]",
    },
    {
      id: 2,
      title: "Personal Career Growth",
      icon: <ChartBarHorizontalIcon width={32} height={32} />,
      bg: "bg-[#EBEBFF]",
      color: "text-[#564FFD]",
    },
    {
      id: 3,
      title: "Vacation & Paid Time Off",
      icon: <ArmchairIcon />,
      bg: "bg-[#E1F7E3]",
      color: "text-[#23BD33]",
    },
    {
      id: 4,
      title: "Special Allowance & Bonuse",
      icon: <GiftIcon />,
      bg: "bg-[#FFF2E5]",
      color: "text-[#FD8E1F]",
    },
    {
      id: 5,
      title: "Competitive Salary",
      icon: <CreditCardIcon width={32} height={32} />,
      bg: "bg-[#E1F7E3]",
      color: "text-[#23BD33]",
    },
    {
      id: 6,
      title: "Well-being memberships",
      icon: <HandshakeIcon width={32} height={32} />,
      bg: "bg-[#FFEEE8]",
      color: "text-[#E34444]",
    },
    {
      id: 7,
      title: "Maternity/Paternity Benefits",
      icon: <TrophyIcon />,
      bg: "bg-[#F5F7FA]",
      color: "text-[#1D2026]",
    },
    {
      id: 8,
      title: "Eduguard Annual Events",
      icon: <ForkKnifeIcon />,
      bg: "bg-[#EBEBFF]",
      color: "text-[#564FFD]",
    },
  ],
};
// career position
export const careerPositions = {
  title: "Our all open positions (04)",
  positions: [
    {
      id: 1,
      title: "Product Designer (UI/UX Designer)",
      facts: [
        {
          id: 1,
          label: "Tokyo, Japan",
          icons: <MapPinLineIcon />,
          color: "text-[#564FFD]",
        },
        {
          id: 2,
          label: "Full-Time",
          icons: <BriefcaseIcon />,
          color: "text-[#23BD33]",
        },
        {
          id: 3,
          label: "01 Vacancy",
          icons: <ClipboardTextIcon />,
          color: "text-[#FD8E1F]",
        },
      ],
      deadline: "30 June, 2021",
    },
    {
      id: 2,
      title: "Social Media Manager",
      facts: [
        {
          id: 1,
          label: "Moscow, Russia",
          icons: <MapPinLineIcon />,
          color: "text-[#564FFD]",
        },
        {
          id: 2,
          label: "Full-Time",
          icons: <BriefcaseIcon />,
          color: "text-[#23BD33]",
        },
        {
          id: 3,
          label: "01 Vacancy",
          icons: <ClipboardTextIcon />,
          color: "text-[#FD8E1F]",
        },
      ],
      deadline: "30 June, 2021",
    },
    {
      id: 3,
      title: "Director of Accounting",
      facts: [
        {
          id: 1,
          label: "Mumbai, India",
          icons: <MapPinLineIcon />,
          color: "text-[#564FFD]",
        },
        {
          id: 2,
          label: "Full-Time",
          icons: <BriefcaseIcon />,
          color: "text-[#23BD33]",
        },
        {
          id: 3,
          label: "03 Vacancy",
          icons: <ClipboardTextIcon />,
          color: "text-[#FD8E1F]",
        },
      ],
      deadline: "30 June, 2021",
    },
    {
      id: 4,
      title: "Principal Software Engineer",
      facts: [
        {
          id: 1,
          label: "Mumbai, India",
          icons: <MapPinLineIcon />,
          color: "text-[#564FFD]",
        },
        {
          id: 2,
          label: "Full-Time",
          icons: <BriefcaseIcon />,
          color: "text-[#23BD33]",
        },
        {
          id: 3,
          label: "03 Vacancy",
          icons: <ClipboardTextIcon />,
          color: "text-[#FD8E1F]",
        },
      ],
      deadline: "30 June, 2021",
    },
  ],
};
// career details
export const careerDetails = {
  title: "Product Designer (UI/UX Designer)",
  facts: [
    {
      id: 1,
      label: "Tokyo, Japan",
      icons: <MapPinLineIcon />,
      color: "text-[#564FFD]",
    },
    {
      id: 2,
      label: "Full-Time",
      icons: <BriefcaseIcon />,
      color: "text-[#23BD33]",
    },
    {
      id: 3,
      label: "01 Vacancy",
      icons: <ClipboardTextIcon />,
      color: "text-[#FD8E1F]",
    },
  ],
  info: [
    {
      id: 1,
      label: "ADDRESS",
      text: "1702 Olympic Boulevard\nSanta Monica, CA 90404",
    },
    {
      id: 2,
      label: "CONTACT",
      text: "career.eduguard@gamil.com\n(219) 555-0114",
    },
  ],
};
