import React from "react";
import styles from "./SingleApplication.module.css";
import type { Application } from "./api/applications";

const formatGBP = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);

const formatDate = (raw: string) => {
  if (!raw || typeof raw !== "string") return raw;

  const datePart = raw.split("T")[0];
  const [y, m, d] = datePart.split("-");
  if (!y || !m || !d) return raw;

  return `${d}-${m}-${y}`;
};

const SingleApplication = ({ application }: { application: Application }) => {
  const fullName = `${application.first_name} ${application.last_name}`;

  return (
    <div
      className={styles.SingleApplication}
      aria-label={`${application.company} application`}
    >
      <div className={styles.cell}>
        <span className={styles.label}>Company</span>
        {application.company}
      </div>

      <div className={styles.cell}>
        <span className={styles.label}>Name</span>
        {fullName}
      </div>

      <div className={styles.cell}>
        <span className={styles.label}>Email</span>
        <a className={styles.email} href={`mailto:${application.email}`}>
          {application.email}
        </a>
      </div>

      <div className={`${styles.cell} ${styles.right}`}>
        <span className={styles.label}>Loan amount</span>
        {formatGBP(application.loan_amount)}
      </div>

      <div className={`${styles.cell} ${styles.right}`}>
        <span className={styles.label}>Application date</span>
        {formatDate(application.date_created)}
      </div>

      <div className={`${styles.cell} ${styles.right}`}>
        <span className={styles.label}>Expiry date</span>
        {formatDate(application.expiry_date)}
      </div>
    </div>
  );
};

export default SingleApplication;
