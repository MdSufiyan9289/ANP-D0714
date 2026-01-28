import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const About = () => {
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "ADMIN")
    navigate(`/${user.role.toLowerCase()}/home`);
  }, []);
  return (
    <div style={ {
    padding: "40px",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  }}>
      <h1 style={ {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight:"600",
    fontSize:"24px"
  }}>About Examify</h1>

      <p style={styles.text}>
        <strong>Examify</strong> is an online examination platform designed to
        help students test their knowledge and skills through structured,
        time-bound quizzes.
      </p>

      <p style={styles.text}>
        Students can participate in exams across various subjects such as
        Java, Python, SQL, and other technical domains, all from a single,
        easy-to-use interface.
      </p>

      <p style={styles.text}>
        Each exam is conducted under a fixed time limit and is evaluated
        automatically to provide quick and accurate results.
      </p>

      <h2 style={styles.subHeading}>Why Examify?</h2>
      <ul style={styles.list}>
        <li>Simple and easy-to-use exam interface</li>
        <li>Time-based online assessments</li>
        <li>No negative marking</li>
        <li>Instant result after exam submission</li>
        <li>Track your exam history and performance</li>
      </ul>

      <p style={styles.text}>
        Examify aims to create a fair, transparent, and stress-free examination
        experience for students.
      </p>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  subHeading: {
    marginTop: "30px",
    marginBottom: "10px",
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.6",
    margin: "15px 0px",

  },
  list: {
    paddingLeft: "20px",
    fontSize: "16px",
  },
};

export default About;
