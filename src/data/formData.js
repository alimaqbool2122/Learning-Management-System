import { assets } from "@/constants/assets";
import { validationRules } from "@/lib/validationRules ";

// Sign Up Form Fields
export const SIGNUP_FIELDS = [
  {
    label: "First Name",
    name: "firstName",
    placeholder: "First name...",
    validation: validationRules.firstName,
  },
  {
    label: "Last Name",
    name: "lastName",
    placeholder: "Last name...",
    validation: validationRules.lastName,
  },
  {
    label: "Username",
    name: "username",
    placeholder: "Username...",
    validation: validationRules.userName,
  },
  {
    label: "Email",
    name: "email",
    placeholder: "Email address",
    validation: validationRules.email,
  },
  {
    label: "Password",
    name: "password",
    type: "password",
    placeholder: "Create password",
    showPasswordToggle: true,
    validation: validationRules.password,
  },
];

// Sign In Form Fields
export const SIGNIN_FIELDS = [
  {
    label: "Email",
    name: "email",
    placeholder: "Email address",
    validation: validationRules.email,
  },
  {
    label: "Password",
    name: "password",
    type: "password",
    placeholder: "Password",
    showPasswordToggle: true,
    validation: validationRules.password,
  },
];

// Reset Password Form Fields
export const RESET_PASSWORD_FIELDS = [
  {
    label: "Password",
    name: "password",
    type: "password",
    placeholder: "Create password",
    showPasswordToggle: true,
    validation: validationRules.password,
  },
  {
    label: "Confirm Password",
    name: "password_confirmation",
    type: "password",
    placeholder: "Confirm password",
    showPasswordToggle: true,
  },
];

// Account Settings Form Fields
export const ACCOUNT_SETTINGS_FIELDS = [
  {
    label: "First Name",
    name: "firstName",
    placeholder: "First name...",
    validation: validationRules.firstName,
    className: "col-span-12 lg:col-span-6",
  },
  {
    label: "Last Name",
    name: "lastName",
    placeholder: "Last name...",
    validation: validationRules.lastName,
    className: "col-span-12 lg:col-span-6",
  },
  {
    label: "Username",
    name: "username",
    placeholder: "Username...",
    validation: validationRules.userName,
    className: "col-span-12",
  },
  {
    label: "Email",
    name: "email",
    placeholder: "Email address",
    validation: validationRules.email,
    className: "col-span-12",
  },
];

// Change Password Form Fields
export const CHANGE_PASSWORD_FIELDS = [
  {
    label: "Current Password",
    name: "currentPassword",
    type: "password",
    placeholder: "Current Password",
    showPasswordToggle: true,
    validation: validationRules.currentPassword,
    className: "col-span-12",
  },
  {
    label: "New Password",
    name: "newPassword",
    type: "password",
    placeholder: "New Password",
    showPasswordToggle: true,
    validation: validationRules.newPassword,
    className: "col-span-12",
  },
  {
    label: "Confirm new password",
    name: "confirmNewPassword",
    type: "password",
    placeholder: "Confirm new password",
    showPasswordToggle: true,
    className: "col-span-12",
  },
];

// Contact Us Form Fields
export const CONTACT_FIELDS = [
  {
    label: "First Name",
    name: "firstName",
    placeholder: "First name...",
    validation: validationRules.firstName,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "Last Name",
    name: "lastName",
    placeholder: "Last name...",
    validation: validationRules.lastName,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "Email",
    name: "email",
    placeholder: "Email address",
    validation: validationRules.email,
    className: "col-span-12",
  },
  {
    label: "Subject",
    name: "subject",
    placeholder: "Message Subject",
    validation: validationRules.subject,
    className: "col-span-12",
  },
  {
    label: "Message",
    name: "message",
    placeholder: "Message Subject",
    validation: validationRules.message,
    className: "col-span-12",
    rows: 3,
    as: "textarea",
  },
];

// Teacher Positions
export const TEACHER_POSITIONS = [
  "Arabic Teacher",
  "Physics Teacher",
  "Chemistry Teacher",
  "Biology Teacher",
  "Mathematics Teacher",
];

// Teacher Sign Up Text Fields
export const TEACHER_SIGNUP_FIELDS = [
  {
    label: "First Name",
    name: "firstName",
    placeholder: "First name...",
    validation: validationRules.firstName,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "Last Name",
    name: "lastName",
    placeholder: "Last name...",
    validation: validationRules.lastName,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "Email",
    name: "email",
    placeholder: "Email Address",
    validation: validationRules.email,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "Teaching Experience",
    name: "teachingExperience",
    placeholder: "3 Years",
    validation: validationRules.teachingExperience,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "Availability (How many hours/week)",
    name: "availability",
    placeholder: "10 Hours/week",
    validation: validationRules.availability,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "Expected Class Time",
    name: "expectedClassTime",
    placeholder: "6:00 PM - 8:00 PM",
    validation: validationRules.expectedClassTime,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "City",
    name: "city",
    placeholder: "City",
    validation: validationRules.city,
    className: "col-span-12 md:col-span-6",
  },
  {
    label: "State/Region",
    name: "stateRegion",
    placeholder: "State/Region",
    validation: validationRules.stateRegion,
    className: "col-span-12 md:col-span-6",
  },
];

export const SIGN_WITH = [
  { name: "Google", image: assets.Google },
  { name: "Apple", image: assets.apple },
];
