import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const BASE_URL = "https://api-stage-ecommerce-clicon.vercel.app";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers) => {
    const raw = Cookies.get("TOKEN");
    if (raw) headers.set("Authorization", `Bearer ${raw.replace(/"/g, "")}`);
    headers.set("Accept", "application/json");
    return headers;
  },
});

export const customBaseQuery = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error) {
    const { status } = result.error;
    const url = typeof args === "string" ? args : args?.url;

    if (status === 401 && !url?.includes("/login")) {
      return {
        error: {
          status: 401,
          data: { message: "Your session has expired. Please login again." },
        },
      };
    }

    if (status === 500) {
      console.log("Server Error (500)");
    } else {
      console.log("API Error:", result.error);
    }
  }

  return result;
};
