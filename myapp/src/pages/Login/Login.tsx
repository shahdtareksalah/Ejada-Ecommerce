import { Navigate } from "react-router-dom";
import useLogin from "@hooks/useLogin";
import { Heading } from "@components/common";
import { Input } from "@components/Form";
import { Form, Button, Row, Col, Alert, Spinner } from "react-bootstrap";
import styles from "./Login.module.css";

const Login = () => {
  const {
    error,
    loading,
    accessToken,
    formErrors,
    searchParams,
    register,
    handleSubmit,
    submitForm,
  } = useLogin();

  if (accessToken) {
    return <Navigate to="/" />;
  }

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <Heading className={styles.loginHeading} title="User Login" />

        {searchParams.get("message") === "login_required" && (
          <Alert className={styles.alertCustom} variant="success">
            You need to login to view this content
          </Alert>
        )}

        {searchParams.get("message") === "account_created" && (
          <Alert className={styles.alertCustom} variant="success">
            Your account successfully created, please login
          </Alert>
        )}

        <Form onSubmit={handleSubmit(submitForm)}>
          <Form.Group className={styles.formGroup} controlId="loginEmail">
            <Form.Label className={styles.formLabel}>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              isInvalid={!!formErrors.email}
              className={styles.formControl}
            />
            {formErrors.email?.message && (
              <Form.Control.Feedback type="invalid">
                {formErrors.email.message}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className={styles.formGroup} controlId="loginPassword">
            <Form.Label className={styles.formLabel}>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              isInvalid={!!formErrors.password}
              className={styles.formControl}
            />
            {formErrors.password?.message && (
              <Form.Control.Feedback type="invalid">
                {formErrors.password.message}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Button
            variant="info"
            type="submit"
            className={styles.submitButton}
            disabled={loading === "pending"}
          >
            {loading === "pending" ? (
              <>
                <Spinner
                  animation="border"
                  size="sm"
                  className={styles.buttonSpinner}
                />
                Loading...
              </>
            ) : (
              "Submit"
            )}
          </Button>

          {error && (
            <p style={{ color: "#DC3545", marginTop: "10px", textAlign: "center" }}>
              {error}
            </p>
          )}
        </Form>
      </div>
    </div>
  );
};

export default Login;
