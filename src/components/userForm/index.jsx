import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserInfo } from "../../redux/actions";
import styles from "./styles.module.css";

const UserForm = () => {
  const dispatch = useDispatch();
  const currentName = useSelector((state) => state.name);

  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const newErrors = {};

    if (!trimmedName) {
      newErrors.name = "Name is required";
    }

    if (!status) {
      newErrors.status = "Choose status";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    dispatch(
      setUserInfo({
        name: trimmedName,
        status: status,
      })
    );

    setName("");
    setStatus("");
  };

  return (
    <div className={styles.formBlock}>
      <h2>Edit User Information</h2>

      <form onSubmit={submitHandler}>
        <div className={styles.field}>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            placeholder={currentName}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? styles.inputError : ""}
          />
          {errors.name && <p className={styles.error}>{errors.name}</p>}
        </div>

        <div className={styles.field}>
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={errors.status ? styles.inputError : ""}
          >
            <option value="">Choose status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
          {errors.status && <p className={styles.error}>{errors.status}</p>}
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default UserForm;