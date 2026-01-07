export interface Hospital {
  id: number;
  name: string;
  city: string;
  state: string;
}

export interface DashboardCounts {
  Hospitals: number;
  Users: number;
  Patients: number;
}
