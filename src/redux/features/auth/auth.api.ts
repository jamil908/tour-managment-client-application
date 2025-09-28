import { baseApi } from "@/redux/baseApi";
import type { IResponse, IsendOtp, IVerifyOtp, T } from "@/types";

 export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (userInfo) => ({
        url: "/auth/login",
        method: "POST",
        data: userInfo,
      }),

    }),
    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
  
      }),
      invalidatesTags:["USER"]
    }),
    register: builder.mutation({
      query: (userInfo) => ({
        url: "/user/register",
        method: "POST",
        data: userInfo,
      }),
    }),
    sentOtp: builder.mutation<IResponse<null>,IsendOtp>({
      query: (userInfo) => ({
        url: "/otp/send",
        method: "POST",
        data: userInfo,
      }),
    }),
    verifyOtp: builder.mutation<IResponse<null>,IVerifyOtp>({
      query: (userInfo) => ({
        url: "/otp/verify",
        method: "POST",
        data: userInfo,
      }),
    }),
    userInfo: builder.query<IResponse<T>,IVerifyOtp>({
      query: () => ({
        url: "/user/me",
        method: "GET",
      }),
      providesTags:["USER"]
    }),
  }),
});

export const { useRegisterMutation,useLogoutMutation, useLoginMutation , useSentOtpMutation, useVerifyOtpMutation,useUserInfoQuery} = authApi