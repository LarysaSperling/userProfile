import { useSelector } from "react-redux";
import styles from "./styles.module.css";

const User = () => {
  const name = useSelector((state) => state.name);
  const status = useSelector((state) => state.status);

  return (
    <div className={styles.user}>
      <h2>User Information</h2>

      <p>
        <strong>Name:</strong> {name}
      </p>

      <p>
        <strong>Status:</strong>
        <span className={status === "online" ? styles.online : styles.offline}>
          {status}
        </span>
      </p>
    </div>
  );
};

export default User;