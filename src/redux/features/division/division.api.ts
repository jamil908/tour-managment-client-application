import { baseApi } from "@/redux/baseApi";

 export const divisionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addDivision: builder.mutation({
      query: (divisionData) => ({
        url: "/division/create",
        method: "POST",
        data: divisionData,
      }),
      invalidatesTags:["DIVISION"]
    }),
     removeDivision: builder.mutation({
      query: (divisionId) => ({
        url: `/tour/tour-types/${divisionId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["DIVISION"],
    }),
       getDivision: builder.query({
      query: () => ({
        url: "/division",
        method: "GET",
      }),
      providesTags:["DIVISION"],
      transformResponse : (response)=> response.data
    }),
  
  }),
});

export const {useAddDivisionMutation,useGetDivisionQuery} = divisionApi