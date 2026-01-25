import styles from "../SingleApplication.module.css";

const ApplicationShimmer = () => {
  return (
    <div className={styles.SingleApplication}>
      <div className={styles.cell}>
        <sub>Company</sub>
        <div className={styles.shimmer}></div>
      </div>
      <div className={styles.cell}>
        <sub>Name</sub>
        <div className={styles.shimmer}></div>
      </div>
      <div className={styles.cell}>
        <sub>Email</sub>
        <div className={styles.shimmer}></div>
      </div>
      <div className={styles.cell}>
        <sub>Loan Amount</sub>
        <div className={styles.shimmer}></div>
      </div>
      <div className={styles.cell}>
        <sub>Application Date</sub>
        <div className={styles.shimmer}></div>
      </div>
      <div className={styles.cell}>
        <sub>Expiry date</sub>
        <div className={styles.shimmer}></div>
      </div>
    </div>
  );
};

export default ApplicationShimmer;
