import styled from "styled-components";
import SingleApplication from "./SingleApplication";

export const ListApplications = ({
  applications,
}: {
  applications: ApplicationResponse[];
}) => {
  return (
    <ListApplicationsWrapper>
      {applications.map((application) => (
        <SingleApplication key={application.id} application={application} />
      ))}
    </ListApplicationsWrapper>
  );
};
export default ListApplications;

const ListApplicationsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
`;
