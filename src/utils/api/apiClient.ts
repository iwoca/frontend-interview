export default class ApiClient {
  private apiKey: string;
  private apiUrl: string;

  // TODO: make these configurable via env vars and setup for reusability for a real API
  constructor(apiUrl?: string, apiKey?: string) {
    this.apiUrl = import.meta.env.API_URL || "http://localhost:3001";
    this.apiKey = apiKey;
  }

  private async fetchFromApi<T>(url: string): Promise<T | ApiError> {
    try {
      const response = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      if (!response.ok) {
        throw new Error("HTTP error, status = " + response.status);
      }
      return (await response.json()) as T;
    } catch (err) {
      // console.error(err);
      // TODO: push this to a logging service
      return {
        message: "An error has occurred while fetching data",
      } as ApiError;
    }
  }

  async getApplications(
    page: number,
    limit: number
  ): Promise<ApplicationResponse[] | ApiError> {
    const url = `${this.apiUrl}/api/applications?_page=${page}&_limit=${limit}`;
    console.log("Fetching applications from URL:", url);
    return this.fetchFromApi<ApplicationResponse[]>(url);
  }
}
