import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react"

export const applicationsApi = createApi({
  reducerPath: "applicationsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:8000/api/v1", credentials: "include" }),
  endpoints: (builder) => ({
    createApplication: builder.mutation({
      query: (application) => ({
        url: "/jobs",
        method: "POST",
        body: application
      })
    }),
    getApplications: builder.query({
      query: () => "/jobs"
    })
  })
})

export const {useCreateApplicationMutation, useGetApplicationsQuery} = applicationsApi