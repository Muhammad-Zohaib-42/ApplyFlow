import { MapPin, Pencil, Trash } from "lucide-react";

interface ApplicationTableRowType {
  key: string;
  id: string;
  companyName: string;
  companyLocation: string;
  jobTitle: string;
  jobStatus: string;
  appliedAt: string;
}

const ApplicationsTableRow = ({
  id,
  companyName,
  companyLocation,
  jobTitle,
  jobStatus,
  appliedAt,
}: ApplicationTableRowType) => {
  let theme = null

  switch (jobStatus) {
    case "saved":
      theme = "bg-status-saved text-status-saved-foreground";
      break;
    case "applied":
      theme = "bg-status-applied text-status-applied-foreground";
      break;
    case "interview":
      theme = "bg-status-interview text-status-interview-foreground";
      break;
    case "offer":
      theme = "bg-status-offer text-status-offer-foreground";
      break;
    case "rejected":
      theme = "bg-status-rejected text-status-rejected-foreground";
  }
  return (
    <tr key={id} className="border-b border-border">
      <td className="p-3">
        <div>
          <div>{companyName}</div>
          <div className="flex items-center gap-0.5">
            <MapPin size={14} className="text-muted" />
            <span className="text-sm text-muted">{companyLocation}</span>
          </div>
        </div>
      </td>
      <td className="p-3">{jobTitle}</td>
      <td className="p-3">
        <div className={`${theme} py-1 px-3 rounded-md w-fit`}>
          {jobStatus}
        </div>
      </td>
      <td className="p-3">{appliedAt}</td>
      <td className="p-3 space-x-2">
        <button className="p-2 border border-border rounded-md transition-colors duration-300 hover:bg-edit-hover hover:text-edit-hover-foreground cursor-pointer">
          <Pencil size={18} />
        </button>
        <button className="p-2 border border-border rounded-md transition-colors duration-300 hover:bg-delete-hover hover:text-delete-hover-foreground cursor-pointer">
          <Trash size={18} />
        </button>
      </td>
    </tr>
  );
};

export default ApplicationsTableRow;
