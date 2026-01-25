import React from "react";
import SingleApplication from "./SingleApplication";
import ApplicationShimmer from "./shimmer/ApplicationShimmer";
import { Button } from "./ui/Button/Button";
import styles from "./Applications.module.css";
import { useApplications } from "./hooks/useApplications";

const Applications = () => {
  const { applications, loading, initialLoading, hasMore, error, handleLoadMore, retry } = useApplications();

  return (
    <div className={styles.Applications}>
      {error ? (
        <div className={styles.error}>
          <p>Error: {error}</p>
          <Button onClick={retry} className="">Retry</Button>
        </div>
      ) : initialLoading ? (
        [...Array(5)].map((_, index) => (
          <ApplicationShimmer key={index} />
        ))
      ) : (
        <>
          {applications.map((application) => (
            <SingleApplication key={application.id} application={application} />
          ))}
          
          {loading && (
            <>
              {[...Array(5)].map((_, index) => (
                <ApplicationShimmer key={`loading-${index}`} />
              ))}
            </>
          )}
          
          {hasMore && !loading && (
            <Button 
              onClick={handleLoadMore} 
              disabled={loading}
              className={styles.loadMoreButton}
            >
              Load more
            </Button>
          )}
        </>
      )}
    </div>
  );
};

export default Applications;
