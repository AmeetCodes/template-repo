import React from 'react';

// Define the available status types — kept broad so any string can be passed
export type Status =
  | 'Active'
  | 'Stalled'
  | 'Completed'
  | 'Pending Verification'
  | 'Under Investigation'
  | 'Red Flagged'
  | 'Verified & Action Taken'
  | 'Verified & Cease Order Issued'
  | 'Rejected'
  | string; // fallback for any future status strings

export interface StatusBadgeProps {
  /** The current status of the project or report. */
  status: Status;
}

/**
 * A reusable component to display project or report status with appropriate color coding.
 * @param {StatusBadgeProps} props - The component props.
 */
export default function StatusBadge({ status }: StatusBadgeProps) {
  let colorClasses: string;

  // Determine the color scheme based on the status
  switch (status) {
    case 'Completed':
      colorClasses = 'bg-green-100 text-green-800';
      break;
    case 'Active':
      colorClasses = 'bg-blue-100 text-blue-800';
      break;
    case 'Stalled':
      colorClasses = 'bg-yellow-100 text-yellow-800';
      break;
    case 'Red Flagged':
      colorClasses = 'bg-red-100 text-red-800';
      break;
    case 'Pending Verification':
      colorClasses = 'bg-gray-100 text-gray-800';
      break;
    case 'Under Investigation':
      colorClasses = 'bg-purple-100 text-purple-800';
      break;
    default:
      colorClasses = 'bg-gray-500 text-white';
      break;
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${colorClasses} shadow-sm`}
    >
      {status}
    </span>
  );
}