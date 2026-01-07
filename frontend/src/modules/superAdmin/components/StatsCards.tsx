interface Props {
  hospitals: number;
  patients: number;
  staffs: number;
}

export function StatsCards({ hospitals, patients, staffs }: Props) {
  return (
    <div>
      <div>Total Hospitals: {hospitals}</div>
      <div>Total Patients: {patients}</div>
      <div>Total Staffs: {staffs}</div>
    </div>
  );
}
