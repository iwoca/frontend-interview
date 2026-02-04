const API_BASE = "http://localhost:3001/api";
const PAGE_LIMIT = 5;

export type Application = {
  id: number;
  loan_amount: number;
  first_name: string;
  last_name: string;
  company: string;
  email: string;
  date_created: string;
  expiry_date: string;
};

function hasNextLink(linkHeader: string | null): boolean {
  if (!linkHeader) return false;

  return /rel="?next"?/.test(linkHeader);
}

export async function fetchApplications(
  page = 1
): Promise<{ data: Application[]; hasNext: boolean }> {
  const res = await fetch(
    `${API_BASE}/applications?_page=${page}&_limit=${PAGE_LIMIT}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch applications");
  }

  const data = (await res.json()) as Application[];
  const linkHeader = res.headers.get("Link");
  const hasNext = hasNextLink(linkHeader);

  return { data, hasNext };
}
