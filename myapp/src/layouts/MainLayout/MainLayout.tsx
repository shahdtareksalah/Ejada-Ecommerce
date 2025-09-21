import { Outlet } from "react-router-dom";
import { Container } from "react-bootstrap";
import { Header, Footer } from "@components/common";

import styles from "./MainLayout.module.css";
const { container, wrapper } = styles;

const MainLayout = () => {
  return (
    <Container fluid className={container}>
      <Header />
      <div className={wrapper}>
        <Outlet />
      </div>
      <Footer />
    </Container>
  );
};

export default MainLayout;