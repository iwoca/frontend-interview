import { useEffect, useState } from "react";

export const useApplications = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchApplications = async (pageNum: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `http://localhost:3001/api/applications?_page=${pageNum}&_limit=5`
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch applications: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (pageNum === 1) {
        setApplications(data);
        setInitialLoading(false);
      } else {
        setApplications((prev) => [...prev, ...data]);
      }
      
      if (data.length < 5) {
        setHasMore(false);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
      setError(errorMessage);
      console.error("Error fetching applications:", error);
      setInitialLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications(1);
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchApplications(nextPage);
  };

  const retry = () => {
    setError(null);
    setPage(1);
    setHasMore(true);
    setInitialLoading(true);
    fetchApplications(1);
  };

  return {
    applications,
    loading,
    initialLoading,
    hasMore,
    error,
    handleLoadMore,
    retry,
  };
};
