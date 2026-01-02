import React, { useEffect, useState } from "react";
import styles from "./Applications.module.css";
import ApiClient from "./utils/api/apiClient";
import ListApplications from "./components/ListApplications";
import { Button } from "./ui/Button/Button";
import { NoApplications } from "./components/NoApplications";
import styled from "styled-components";

const apiClient = new ApiClient();
const applicationsLimit = 5;

const Applications = () => {
  const [applications, setApplications] = useState<
    ApplicationResponse[] | null
  >([]);
  const [error, setFetchError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        const data = await apiClient.getApplications(page, applicationsLimit);
        if ("message" in data) {
          setFetchError({ message: data.message, isError: true });
        } else {
          setApplications(data);
        }
      } catch (err) {
        setFetchError({ message: "An error occurred.", isError: true });
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [page]);

  const loadMoreApplications = () => {
    setPage((prevPage) => prevPage + 1);
  };

  const onStart = () => {
    setPage(1);
    setApplications([]);
    setFetchError(null);
  };

  // TODO: Set a more stylish error and loader more appropriate for the app design
  return (
    <div className={styles.Applications}>
      {loading && <p>Loading applications...</p>}
      {error && <p className={styles.Error}>Error: {error.message}</p>}
      {!loading && !error && applications && applications.length === 0 && (
        <NoApplications onStart={onStart} />
      )}
      {!loading && !error && applications && applications.length > 0 && (
        <ApplicationsWrapper>
          <ListApplications applications={applications} />
          <Button onClick={loadMoreApplications} className={""}>
            Load more
          </Button>
        </ApplicationsWrapper>
      )}
    </div>
  );
};

export default Applications;

const ApplicationsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;
