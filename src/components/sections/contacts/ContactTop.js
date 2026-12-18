import Link from "next/link";

const ContactTop = () => {
  return (
    <section className="tj-contact-area section-space">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading text-center">
              <span className="sub-title wow fadeInUp" data-wow-delay="0.1s">
                CONTACT US
              </span>
              <h2 className="sec-title text-anim">Our contact information</h2>
            </div>
          </div>
        </div>
        <div className="row rg-30 justify-content-center">
          <div className="col-lg-4 col-md-6">
            <div
              className="contact-item style-2 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <div className="contact-icon">
                <i className="tji-email"></i>
              </div>

              <h3 className="contact-title">Email us</h3>

              <ul className="contact-list">
                <li>
                  <Link href="mailto:info@goelv8.asia">info@goelv8.asia</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div
              className="contact-item style-2 wow fadeInUp"
              data-wow-delay="0.3s"
            >
              <div className="contact-icon">
                <i className="tji-phone"></i>
              </div>

              <h3 className="contact-title">Call us</h3>

              <ul className="contact-list">
                <li>
                  <Link href="tel:+94112224181">+94 112 22 4181</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div
              className="contact-item style-2 wow fadeInUp"
              data-wow-delay="0.5s"
            >
              <div className="contact-icon">
                <i className="tji-location"></i>
              </div>

              <h3 className="contact-title">Our Location</h3>

              <p>No 11, Castle Lane, Colombo 04, Sri Lanka</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactTop;
