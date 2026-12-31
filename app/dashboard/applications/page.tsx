"use client"

import ApplicationsTableRow from "@/components/ApplicationsTableRow";
import Modal from "@/components/Modal";
import {Search, Plus, Loader} from "lucide-react"
import { useState } from "react";

const applications = [
  {
    id: "1",
    companyName: "Google",
    companyLocation: "Mountain View, CA",
    jobTitle: "Frontend Developer Intern",
    jobStatus: "interview",
    appliedAt: "Dec 24, 2026",
  },
  {
    id: "2",
    companyName: "Microsoft",
    companyLocation: "Redmond, WA",
    jobTitle: "Software Engineer",
    jobStatus: "applied",
    appliedAt: "Dec 22, 2026",
  },
  {
    id: "4",
    companyName: "Amazon",
    companyLocation: "Seattle, WA",
    jobTitle: "Full Stack Developer Intern",
    jobStatus: "rejected",
    appliedAt: "Dec 18, 2026",
  },
  {
    id: "5",
    companyName: "Netflix",
    companyLocation: "Los Gatos, CA",
    jobTitle: "Frontend Engineer",
    jobStatus: "offer",
    appliedAt: "Dec 15, 2026",
  },
  {
    id: "6",
    companyName: "Stripe",
    companyLocation: "San Francisco, CA",
    jobTitle: "Backend Developer",
    jobStatus: "applied",
    appliedAt: "Dec 12, 2026",
  },
  {
    id: "7",
    companyName: "Vercel",
    companyLocation: "Remote",
    jobTitle: "Junior Full Stack Developer",
    jobStatus: "interview",
    appliedAt: "Dec 10, 2026",
  }
];

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="flex flex-col overflow-y-hidden">
      <div className="flex items-start justify-between">
        <div className="space-y-0.5">
          <h1 className="font-bold text-3xl">Applications</h1>
          <p className="text-muted">Manage and track all your job applications.</p>
          <div className="border border-border rounded-md bg-surface flex items-center h-10 pl-2 mt-2">
            <Search className="text-muted" size={20} />
            <input className="grow h-full px-2 outline-none" placeholder="Search company or role..." />
          </div>
        </div>
        <div>
          <button onClick={() => setIsModalOpen(true)} className="px-3.5 py-2 rounded-lg transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary-hover tracking-wide flex items-center gap-1 cursor-pointer">
            <Plus size={20} />
            <span>Add Application</span>
          </button>
          {
            isModalOpen && <Modal onClose={() => setIsModalOpen(false)}>
              <form className="flex flex-col gap-2">
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="company-name">Company Name</label>
                  <input className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md" type="text" id="company-name" placeholder="Enter company name" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="company-location">Company Location</label>
                  <input className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md" type="text" id="company-location" placeholder="Enter company location e.g., San Francisco, CA, Remote" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="job-title">Job Title</label>
                  <input className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md" type="text" id="job-title" placeholder="Enter job title" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="job-description">Job Description</label>
                  <textarea className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md" id="job-description" placeholder="Enter job description" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="job-status">Job Status</label>
                  <select className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md" id="job-status">
                    <option value="saved">Saved</option>
                    <option value="applied">Applied</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="job-source">Job Source</label>
                  <input className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md" type="text" id="job-source" placeholder="Enter job source e.g., LinkedIn, Company Website" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="job-url">Job URL</label>
                  <input className="border border-border outline-none focus:border-focus py-1 px-2 rounded-md" type="text" id="job-url" placeholder="Enter job URL" />
                </div>
                <div className="flex items-center justify-end gap-2 mt-2">
                  <button onClick={() => setIsModalOpen(false)} className="px-3.5 py-2 rounded-lg transition-all duration-300 hover:bg-nav-hover cursor-pointer">Cancel</button>
                  <button className="px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover transition-all duration-300 text-primary-foreground cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 group">
                    <Loader className="hidden group-disabled:block group-disabled:animate-spin" size={20} />
                    <Plus className="group-disabled:hidden" size={20} />
                    <span>Add Application</span>
                  </button>
                </div>
              </form>
            </Modal>
          }
        </div>
      </div>
      <div className="border border-border rounded-md overflow-y-scroll mt-8 grow max-h-107.5 scrollbar-none">
        <table className="w-full rounded-md table-fixed overflow-y-auto max-h-100 scrollbar-none relative">
          <thead className="bg-sidebar sticky top-0 left-0 w-full border-b border-border">
            <tr className="text-muted font-normal text-left">
              <th className="px-3 py-4 w-[25%]">Company</th>
              <th className="px-3 py-4 w-[25%]">Role</th>
              <th className="px-3 py-4 w-[15%]">Status</th>
              <th className="px-3 py-4 w-[20%]">Applied Date</th>
              <th className="px-3 py-4 w-[15%]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              applications.map((application) => <ApplicationsTableRow key={application.id} {...application} />)
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Page