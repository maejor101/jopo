import { parse } from 'csv-parse/sync';
import type { Job, JobsResult } from './types';

export const CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTTk_ivR1Kaw6jVIQ-jfqbD8Jm3eYAZ750npQLeFwstcTFfW9yVDdwe_otHG0aQw69Im8LxGzUGXaj1/pub?output=csv';

function mapRow(row: Record<string, string>): Job | null {
  const id = row.id?.trim();
  if (!id) return null;

  return {
    id,
    title: row.title?.trim() ?? '',
    department: row.department?.trim() ?? '',
    location: row.location?.trim() ?? '',
    opportunity_type: row.opportunity_type?.trim() ?? '',
    salary: row.salary?.trim() ?? '',
    closing_date: row.closing_date?.trim() ?? '',
    reference_number: row.reference_number?.trim() ?? '',
    requirements: row.requirements?.trim() ?? '',
    apply_link: row.apply_link?.trim() ?? '',
  };
}

export async function fetchJobs(): Promise<JobsResult> {
  try {
    const response = await fetch(CSV_URL, {
      headers: { 'Cache-Control': 'no-cache' },
    });

    if (!response.ok) {
      return {
        jobs: [],
        error: `Failed to fetch job data (HTTP ${response.status}).`,
      };
    }

    const csvText = await response.text();

    if (!csvText.trim()) {
      return { jobs: [], error: 'No job data available at this time.' };
    }

    const records = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      relax_column_count: true,
    }) as Record<string, string>[];

    const jobs = records
      .map(mapRow)
      .filter((job): job is Job => job !== null);

    return { jobs, error: null };
  } catch {
    return {
      jobs: [],
      error: 'Unable to load job listings. Please try again later.',
    };
  }
}

export function getJobById(jobs: Job[], id: string): Job | undefined {
  return jobs.find((job) => job.id === id);
}

export function parseRequirements(requirements: string): string[] {
  if (!requirements.trim()) return [];

  return requirements
    .split(/\n|;|\|/)
    .map((item) => item.trim())
    .filter(Boolean);
}
