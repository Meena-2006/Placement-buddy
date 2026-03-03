import styles from "./DetailsPage.module.css";
import { useNavigate } from "react-router-dom";

export default function DetailsPage() {

  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.card}>

        <h2 className={styles.title}>Tell Us About You</h2>

        <select className={styles.input}>
          <option>Year</option>
          <option>1st Year</option>
          <option>2nd Year</option>
          <option>3rd Year</option>
          <option>4th Year</option>
        </select>

        <select className={styles.input}>
          <option>Branch</option>
          <option>CSE</option>
          <option>ECE</option>
          <option>IT</option>
        </select>

        <select className={styles.input}>
          <option>Target Role</option>
          <option>SDE</option>
          <option>Data Analyst</option>
          <option>Marketing</option>
        </select>

        <input
          type="text"
          placeholder="Your Skills (e.g. React, Python)"
          className={styles.input}
        />

        <input
          type="number"
          placeholder="Hours per week available"
          className={styles.input}
        />

        <button
          className={styles.button}
          onClick={() => navigate("/plan")}
        >
          Generate Plan →
        </button>

      </div>
    </div>
  );
}