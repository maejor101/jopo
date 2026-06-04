export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  opportunity_type: string;
  salary: string;
  closing_date: string;
  reference_number: string;
  requirements: string;
  apply_link: string;
}

export interface JobsResult {
  jobs: Job[];
  error: string | null;
}
