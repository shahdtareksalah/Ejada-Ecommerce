import { useAppSelector } from "@store/hooks";
import { Heading } from "@components/common";
import styles from "./Account.module.css";

const Account = () => {
  const accountInfo = useAppSelector((state) => state.auth.user);

  return (
    <div className={styles.accountPage}>
      <div className={styles.accountCard}>
        <Heading className={styles.heading} title="Account Info" />
        <ul className={styles.infoList}>
          <li className={styles.infoItem}>
            <span className={styles.label}>First Name:</span> {accountInfo?.firstName}
          </li>
          <li className={styles.infoItem}>
            <span className={styles.label}>Last Name:</span> {accountInfo?.lastName}
          </li>
          <li className={styles.infoItem}>
            <span className={styles.label}>Email:</span> {accountInfo?.email}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Account;
