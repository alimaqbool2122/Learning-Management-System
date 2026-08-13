export const validationRules = {
  firstName: {
    required: "First Name is required",
    minLength: {
      value: 3,
      message: "First Name must be at least 3 characters",
    },
  },

  lastName: {
    required: "Last Name is required",
    minLength: {
      value: 3,
      message: "Last Name must be at least 3 characters",
    },
  },

  userName: {
    required: "Username is required",
    minLength: {
      value: 3,
      message: "Username must be at least 3 characters",
    },
    maxLength: {
      value: 20,
      message: "Username cannot exceed 20 characters",
    },
    pattern: {
      value: /^[a-zA-Z0-9_.]+$/,
      message:
        "Username can only contain letters, numbers, underscores, and dots",
    },
    validate: {
      noSpaces: (value) =>
        !/\s/.test(value) || "Username cannot contain spaces",
      validStartEnd: (value) =>
        /^[a-zA-Z0-9].*[a-zA-Z0-9]$/.test(value) ||
        "Username must start and end with a letter or number",
    },
  },

  email: {
    required: "Email is required",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address including @",
    },
  },

  password: {
    required: "Password is required",
    minLength: {
      value: 8,
      message: "Password must be at least 8 characters",
    },
    pattern: {
      value:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/,
      message: "Must contain uppercase, lowercase, number & special character",
    },
  },

  confirmPassword: {
    required: "Confirm Password is required",
    minLength: {
      value: 8,
      message: "Confirm Password must be at least 8 characters",
    },
    pattern: {
      value:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/,
      message: "Must contain uppercase, lowercase, number & special character",
    },
  },

  phoneNumber: {
    required: "Phone Number is required",
    minLength: {
      value: 8,
      message: "Phone Number must be at least 8 digits",
    },
  },

  teachingExperience: {
    required: "Teaching Experience is required",
    pattern: {
      value: /^[0-9]+\s*(Years|Year)$/i,
      message: "Experience must be like '3 Years'",
    },
    minLength: {
      value: 1,
      message: "Teaching Experience must be at least 1 digit",
    },
    maxLength: {
      value: 10,
      message: "Teaching Experience cannot exceed 10 characters",
    },
  },

  languages: {
    required: "Please select at least one language",
  },

  onlineTeachingExperience: {
    required: "Please select an option",
  },

  availability: {
    required: "Availability is required",
    pattern: {
      value: /^[0-9]+\s*(Hours|Hour)$/i,
      message: "Availability must be like '10 Hours'",
    },
    minLength: {
      value: 1,
      message: "Availability must be at least 1 digit",
    },
    maxLength: {
      value: 10,
      message: "Availability cannot exceed 10 characters",
    },
  },

  expectedClassTime: {
    required: "Expected Class Time is required",
    minLength: {
      value: 3,
      message: "Class Time must be at least 3 characters",
    },
  },

  position_applying_for: {
    required: "Position is required",
  },

  city: {
    required: "City is required",
    minLength: {
      value: 3,
      message: "City must be at least 3 characters",
    },
  },

  stateRegion: {
    required: "State/Region is required",
    minLength: {
      value: 3,
      message: "State/Region must be at least 3 characters",
    },
  },

  country: {
    required: "Country is required",
  },

  resume: {
    required: "Resume is required",
  },

  profilePicture: {
    required: "Profile Picture is required",
  },

  name: {
    required: "Name is required",
    minLength: {
      value: 3,
      message: "Name must be at least 3 characters",
    },
  },

  cardNumber: {
    required: "Card Number is required",
    pattern: {
      value: /^[0-9\s-]+$/,
      message: "Card Number can only contain numbers, spaces, or dashes",
    },
    minLength: {
      value: 16,
      message: "Card Number must be at least 16 digits",
    },
    maxLength: {
      value: 19,
      message: "Card Number cannot exceed 19 digits",
    },
  },

  expiryDate: {
    required: "Expiry Date is required",
    pattern: {
      value: /^(0[1-9]|1[0-2])\/\d{2}$/,
      message: "Expiry Date must be in MM/YY format",
    },
    minLength: {
      value: 5,
      message: "Expiry Date must be at least 5 characters",
    },
    maxLength: {
      value: 5,
      message: "Expiry Date cannot exceed 5 characters",
    },
  },

  cvv: {
    required: "CVV is required",
    minLength: {
      value: 3,
      message: "CVV must be at least 3 characters",
    },
    maxLength: {
      value: 4,
      message: "CVV cannot exceed 4 characters",
    },
    pattern: {
      value: /^[0-9]+$/,
      message: "CVV must be a number",
    },
  },

  tittle: {
    required: "Tittle is required",
    minLength: {
      value: 3,
      message: "Tittle must be at least 3 characters",
    },
    maxLength: {
      value: 50,
      message: "Tittle cannot exceed 50 characters",
    },
  },

  currentPassword: {
    required: "Current Password is required",
    minLength: {
      value: 8,
      message: "Current Password must be at least 8 characters",
    },
    pattern: {
      value:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/,
      message: "Must contain uppercase, lowercase, number & special character",
    },
  },

  newPassword: {
    required: "New Password is required",
    minLength: {
      value: 8,
      message: "New Password must be at least 8 characters",
    },
    pattern: {
      value:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/,
      message: "Must contain uppercase, lowercase, number & special character",
    },
  },

  confirmNewPassword: {
    required: "Confirm New Password is required",
    minLength: {
      value: 8,
      message: "Confirm New Password must be at least 8 characters",
    },
    pattern: {
      value:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/,
      message: "Must contain uppercase, lowercase, number & special character",
    },
  },
  subject: {
    required: "Subject is required",
    minLength: {
      value: 3,
      message: "Subject must be at least 3 characters",
    },
  },
  message: {
    required: "Message is required",
    minLength: {
      value: 3,
      message: "Message must be at least 3 characters",
    },
    maxLength: {
      value: 500,
      message: "Message cannot exceed 500 characters",
    },
  },
};
