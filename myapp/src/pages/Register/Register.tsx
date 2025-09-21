import useRegister from "@hooks/useRegister";
import { Navigate } from "react-router-dom";
import { Heading } from "@components/common";
import { Input } from "@components/Form";
import { Form, Button, Row, Col, Spinner } from "react-bootstrap";
import styles from "./Register.module.css";

const Register = () => {
  const {
    loading,
    error,
    accessToken,
    formErrors,
    emailAvailabilityStatus,
    submitForm,
    register,
    handleSubmit,
    emailOnBlurHandler,
  } = useRegister();

  if (accessToken) {
    return <Navigate to="/" />;
  }

  return (
    <div className={styles.registerContainer}>
      <div className={styles.registerCard}>
        <Heading className={styles.registerHeading} title="User Registration" />
        <Form onSubmit={handleSubmit(submitForm)} className={styles.registerForm}>
          <Form.Group className={styles.formGroup} controlId="firstName">
            <Form.Label className={styles.formLabel}>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your first name"
              {...register("firstName")}
              isInvalid={!!formErrors.firstName}
              className={styles.formControl}
            />
            {formErrors.firstName?.message && (
              <Form.Control.Feedback type="invalid">
                {formErrors.firstName.message}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className={styles.formGroup} controlId="lastName">
            <Form.Label className={styles.formLabel}>Last Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your last name"
              {...register("lastName")}
              isInvalid={!!formErrors.lastName}
              className={styles.formControl}
            />
            {formErrors.lastName?.message && (
              <Form.Control.Feedback type="invalid">
                {formErrors.lastName.message}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className={styles.formGroup} controlId="email">
            <Form.Label className={styles.formLabel}>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              onBlur={emailOnBlurHandler}
              isInvalid={
                !!formErrors.email ||
                emailAvailabilityStatus === "notAvailable"
              }
              className={styles.formControl}
            />
            {emailAvailabilityStatus === "checking" && (
              <Form.Text className="text-muted">
                Checking email availability...
              </Form.Text>
            )}
            {(formErrors.email?.message ||
              (emailAvailabilityStatus === "notAvailable"
                ? "This email is already in use."
                : "")) && (
              <Form.Control.Feedback type="invalid">
                {formErrors.email?.message || "This email is already in use."}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className={styles.formGroup} controlId="password">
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

          <Form.Group className={styles.formGroup} controlId="confirmPassword">
            <Form.Label className={styles.formLabel}>
              Confirm Password
            </Form.Label>
            <Form.Control
              type="password"
              placeholder="Confirm your password"
              {...register("confirmPassword")}
              isInvalid={!!formErrors.confirmPassword}
              className={styles.formControl}
            />
            {formErrors.confirmPassword?.message && (
              <Form.Control.Feedback type="invalid">
                {formErrors.confirmPassword.message}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Button
            variant="info"
            type="submit"
            className={styles.submitButton}
            disabled={
              emailAvailabilityStatus === "checking" || loading === "pending"
            }
          >
            {loading === "pending" ? (
              <>
                <Spinner animation="border" size="sm" /> Loading...
              </>
            ) : (
              "Submit"
            )}
          </Button>

          {error && <p className={styles.errorText}>{error}</p>}
        </Form>
      </div>
    </div>
  );
};

export default Register;
