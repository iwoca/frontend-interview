import React from "react";
import styles from "./SingleApplication.module.css";
import moment from "moment";
import { BlueLabel } from "../../GlobalTheme";

const SingleApplication = ({
  application,
}: {
  application: ApplicationResponse;
}) => {
  const applicationDate = new Date(application.date_created);
  const formattedApplicationDate = moment(applicationDate).format("DD-MM-YYYY");

  const applicationExpiryDate = new Date(application.expiry_date);
  const formattedExpiryDate = moment(applicationExpiryDate).format(
    "DD-MM-YYYY"
  );

  const formattedLoanAmount = application.loan_amount.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return (
    <div className={styles.SingleApplication}>
      <div className={styles.cell}>
        <sub>Company</sub>
        {application.company}
      </div>
      <div className={styles.cell}>
        <sub>Name</sub>
        {application.first_name} {application.last_name}
      </div>
      <div className={styles.cell}>
        <sub>Email</sub>
        <BlueLabel>{application.email}</BlueLabel>
      </div>
      <div className={styles.cell}>
        <sub>Loan amount</sub>
        {formattedLoanAmount}
      </div>
      <div className={styles.cell}>
        <sub>Application date</sub>
        {formattedApplicationDate}
      </div>
      <div className={styles.cell}>
        <sub>Expiry date</sub>
        {formattedExpiryDate}
      </div>
    </div>
  );
};

export default SingleApplication;
