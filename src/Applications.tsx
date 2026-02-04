import React, { useEffect, useState } from "react";
import SingleApplication from "./SingleApplication";
import { Button } from "./ui/Button/Button";
import { fetchApplications, type Application } from "./api/applications";
import styles from "./Applications.module.css";

const Applications = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPage(1);
  }, []);

  async function loadPage(pageNumber: number) {
    setLoading(true);
    setError(null);

    try {
      const { data, hasNext } = await fetchApplications(pageNumber);

      setApplications((prev) =>
        pageNumber === 1 ? data : [...prev, ...data]
      );

      setHasNext(hasNext);
      setPage(pageNumber);
    } catch {
      setError("Sorry, we couldn’t load applications. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleLoadMore() {
    loadPage(page + 1);
  }

  const isInitialLoading = loading && applications.length === 0;

  return (
    <div className={styles.Applications}>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      {isInitialLoading ? (
        <p>Loading applications…</p>
      ) : (
        <ul className={styles.list} aria-label="Applications">
          {applications.map((app) => (
            <li key={app.id} className={styles.listItem}>
              <SingleApplication application={app} />
            </li>
          ))}
        </ul>
      )}

      {hasNext && (
        <div className={styles.loadMore}>
          <Button
            className={styles.loadMoreButton}
            onClick={handleLoadMore}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load more"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Applications;
