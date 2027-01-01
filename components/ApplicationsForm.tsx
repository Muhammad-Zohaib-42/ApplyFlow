"use client"

import { Plus, Loader } from "lucide-react";
import {useForm} from "react-hook-form"
import {Dispatch, SetStateAction} from "react"
import {useCreateApplicationMutation} from "@/store/api/applicationsApi"
import {toast} from "react-toastify"

interface ApplicationsFormType {
  setIsModalOpen: Dispatch<SetStateAction<boolean>>
}

const ApplicationsForm = ({setIsModalOpen}: ApplicationsFormType) => {
  const {register, handleSubmit, reset, formState: {errors, isSubmitting}} = useForm()
  const [createApplication] = useCreateApplicationMutation()

  const onSubmitHandler = async (data) => {
    const response = await createApplication(data)

    if (response.data.success) {
      toast.success("Job added to list successfully!")
      reset()
      setIsModalOpen(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)} className="flex flex-col gap-2">
      <div className="flex flex-col gap-0.5">
        <label htmlFor="company-name">Company Name</label>
        <input
          className={`border ${errors.companyName ? "border-red-500" : "border-border"} outline-none focus:border-focus py-1 px-2 rounded-md`}
          type="text"
          id="company-name"
          placeholder="Enter company name"
          {...register("companyName", { required: "Company name is required" })}
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <label htmlFor="company-location">Company Location</label>
        <input
          className={`border ${errors.companyLocation ? "border-red-500" : "border-border"} outline-none focus:border-focus py-1 px-2 rounded-md`}
          type="text"
          id="company-location"
          placeholder="Enter company location e.g., San Francisco, CA, Remote"
          {...register("companyLocation", {required: "Company Location is required"})}
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <label htmlFor="job-title">Job Title</label>
        <input
          className={`border ${errors.jobTitle ? "border-red-500" : "border-border"} outline-none focus:border-focus py-1 px-2 rounded-md`}
          type="text"
          id="job-title"
          placeholder="Enter job title"
          {...register("jobTitle", {required: "Job Title is required"})}
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <label htmlFor="job-description">Job Description</label>
        <textarea
          className={`border ${errors.jobDescription ? "border-red-500" : "border-border"} outline-none focus:border-focus py-1 px-2 rounded-md`}
          id="job-description"
          placeholder="Enter job description"
          {...register("jobDescription", {required: "Job Description is required"})}
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <label htmlFor="job-status">Job Status</label>
        <select
          className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md"
          id="job-status"
          {...register("jobStatus", {required: "Job Status is required"})}
        >
          <option value="saved">Saved</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      <div className="flex flex-col gap-0.5">
        <label htmlFor="job-source">Job Source</label>
        <input
          className={`border ${errors.jobSource ? "border-red-500" : "border-border"} outline-none focus:border-focus py-1 px-2 rounded-md`}
          type="text"
          id="job-source"
          placeholder="Enter job source e.g., LinkedIn, Company Website"
          {...register("jobSource", {required: "Job Source is required"})}
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <label htmlFor="job-url">Job URL</label>
        <input
          className={`border ${errors.jobUrl ? "border-red-500" : "border-border"} outline-none focus:border-focus py-1 px-2 rounded-md`}
          type="text"
          id="job-url"
          placeholder="Enter job URL"
          {...register("jobUrl", {required: "Job Url is required"})}
        />
      </div>
      <div className="flex items-center justify-end gap-2 mt-2">
        <button
          onClick={() => setIsModalOpen(false)}
          className="px-3.5 py-2 rounded-lg transition-all duration-300 hover:bg-nav-hover cursor-pointer"
        >
          Cancel
        </button>
        <button disabled={isSubmitting} className="px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover transition-all duration-300 text-primary-foreground cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 group">
          <Loader
            className="hidden group-disabled:block group-disabled:animate-spin"
            size={20}
          />
          <Plus className="group-disabled:hidden" size={20} />
          <span>Add Application</span>
        </button>
      </div>
    </form>
  );
};

export default ApplicationsForm;
