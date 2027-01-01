"use client"

import ApplicationsTableRow from "@/components/ApplicationsTableRow";
import Modal from "@/components/Modal";
import {Search, Plus} from "lucide-react"
import { useState } from "react";
import ApplicationsForm from "@/components/ApplicationsForm"
import {useGetApplicationsQuery} from "@/store/api/applicationsApi"
import {BriefcaseBusiness} from "lucide-react"

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const shimmer = "animate-pulse rounded-md bg-surface-hover";

  const {data, isLoading} = useGetApplicationsQuery()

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
            isModalOpen && <Modal onClose={() => setIsModalOpen(false)}><ApplicationsForm setIsModalOpen={setIsModalOpen} /></Modal>
          }
        </div>
      </div>
      <div className="border border-border rounded-md overflow-y-scroll mt-8 grow h-107.5 max-h-107.5 scrollbar-none">
        <table className="rounded-md table-fixed overflow-y-auto h-full scrollbar-none relative">
          <thead className="bg-sidebar sticky top-0 left-0 w-full border-b border-border">
            <tr className="w-full text-muted font-normal text-left">
              <th className="px-3 py-4 w-[25%]">Company</th>
              <th className="px-3 py-4 w-[25%]">Role</th>
              <th className="px-3 py-4 w-[15%]">Status</th>
              <th className="px-3 py-4 w-[20%]">Applied Date</th>
              <th className="px-3 py-4 w-[15%]">Actions</th>
            </tr>
          </thead>
          <tbody className="h-full w-full bg-red-300">
            {!isLoading && data.data.length == 0 && <div className="h-full w-full text-center flex flex-col gap-2 items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-hover text-muted">
    <BriefcaseBusiness size={26} strokeWidth={1.5} />
  </div>

  <div className="space-y-1">
    <h3 className="text-base font-semibold text-foreground">
      No applications yet
    </h3>
    <p className="max-w-sm text-sm text-muted">
      Start tracking your job search by adding your first application.
    </p>
  </div>
            </div>}
            {
              isLoading ? <div className="w-full">
  {Array.from({ length: 6 }).map((_, index) => (
    <div
      key={index}
      className="grid grid-cols-[25%_25%_15%_20%_15%] items-center border-b border-border px-4 py-5"
    >
      {/* Company + Location */}
      <div className="flex flex-col gap-2">
        <div className={`${shimmer} h-4 w-32`} />
        <div className={`${shimmer} h-3 w-24`} />
      </div>

      {/* Role */}
      <div className={`${shimmer} h-4 w-36`} />

      {/* Status */}
      <div className={`${shimmer} h-6 w-20 rounded-full`} />

      {/* Applied At */}
      <div className={`${shimmer} h-4 w-24`} />

      {/* Actions */}
      <div className="flex gap-2">
        <div className={`${shimmer} h-8 w-8 rounded-md`} />
        <div className={`${shimmer} h-8 w-8 rounded-md`} />
      </div>
    </div>
  ))}
</div> :
              data.data.map((application) => <ApplicationsTableRow key={application.id} {...application} />)
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Page