import { Button } from "../ui/Button/Button";

export const NoApplications = ({ onStart }: { onStart: () => void }) => {
  return (
    <>
      <p>No applications found.</p>
      <Button onClick={onStart} className={""}>
        Go back to the start
      </Button>
    </>
  );
};
