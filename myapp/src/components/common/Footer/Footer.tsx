const Footer = () => {
  return (
    <footer className="bg-black text-light py-5 px-4">
      <div className="container">
        <div className="row gy-4">
          {/* Come by */}
          <div className="col-12 col-md-3">
            <h5 className="fw-bold mb-3">Come by</h5>
            <p className="mb-4">
              <strong>Little Italy Studio</strong><br />
            </p>
            <p>
              <strong>Leslieville Studio</strong><br />
              Toronto, ON <br />
            </p>
          </div>

          {/* Say hello */}
          <div className="col-12 col-md-3">
            <h5 className="fw-bold mb-3">Say hello</h5>
            <p className="mb-3 text-decoration-underline">Email us</p>
            <i className="bi bi-instagram fs-3"></i>
          </div>

          {/* Explore */}
          <div className="col-12 col-md-3">
            <h5 className="fw-bold mb-3">Explore</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none d-block mb-2">Home</a></li>
              <li><a href="/about-us" className="text-light text-decoration-none d-block mb-2">About</a></li>
              <li><a href="#" className="text-light text-decoration-none d-block mb-2">Pricing</a></li>
              <li><a href="#" className="text-light text-decoration-none d-block mb-2">Classes</a></li>
              <li><a href="#" className="text-light text-decoration-none d-block">FAQs</a></li>
            </ul>
          </div>

          {/* Tagline */}
          <div className="col-12 col-md-3">
            <p className="fst-italic text-yellow mb-3">
              Progressive Pilates. <br />
              Low impact, high energy.
            </p>
            <button className="btn bg-white rounded-pill px-4">Sign In</button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row mt-5 pt-4 border-top border-light">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <h1 className="fw-bold display-4">OUR<br />SHADOW</h1>
          </div>
          <div className="col-md-6 d-flex justify-content-center justify-content-md-end align-items-center gap-4">
            <a href="#" className="text-light text-decoration-none">Cancellation Policy</a>
            <a href="#" className="text-light text-decoration-none">Terms</a>
            <a href="#" className="text-light text-decoration-none">Privacy</a>
          </div>
        </div>

        <p className="text-center small mt-3">
          © 2024 Assembly Movement Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
