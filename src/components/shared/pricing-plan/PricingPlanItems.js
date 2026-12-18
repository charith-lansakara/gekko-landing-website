import Link from "next/link";

const PricingPlanItems = ({ isYearlyPlan }) => {
  return (
    <>
      <div className="col-xl-4 col-md-6">
        <div className="pricing__box right-swipe">
          <div className="pricing__header">
            <h4 className="pricing__package-name">Basic</h4>
            <div className="pricing__package-price">
              <span className="pricing__package-currency">$</span>
              <span className="price-number">{isYearlyPlan ? 2.49 : 2.99}</span>
              <span
                className="pricing__package-period period"
                data-year-period="/month"
                data-month-period="/month"
              >
                /{isYearlyPlan ? "month" : "month"}
              </span>
            </div>
            <div className="pricing__package-desc">
              <p>
                Ideal for teams with <span>1 - 20 users</span> managing daily{" "}
                <span>sales leads</span>.
              </p>
            </div>
          </div>
          <div className="pricing__features-list">
            <ul>
              <li className="active">
                <i className="tji-double-check"></i> Lead management dashboard
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Contact & client database
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Lead status tracking
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Basic sales pipeline
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Email notifications
              </li>
              <li>
                <i className="tji-double-check"></i> Team collaboration tools
              </li>
              <li>
                <i className="tji-double-check"></i> Advanced analytics
              </li>
            </ul>
          </div>
          <div className="pricing__btn">
            <Link href="/contact">
              <div className="btn-text">
                <span>Choose package</span>
              </div>
              <span className="btn-icon">
                <i className="tji-angle-right"></i>
                <i className="tji-angle-right"></i>
              </span>
            </Link>
          </div>
        </div>
      </div>
      <div className="col-xl-4 col-md-6">
        <div className="pricing__box active right-swipe">
          <div className="pricing__badge">
            <span>Recommended</span>
          </div>
          <div className="pricing__header">
            <h4 className="pricing__package-name">Business</h4>
            <div className="pricing__package-price">
              <span className="pricing__package-currency">$</span>
              <span
                className="price-number"
                data-year-price="69"
                data-month-price="49"
              >
                {isYearlyPlan ? 3.49 : 3.99}
              </span>
              <span
                className="pricing__package-period period"
                data-year-period="/month"
                data-month-period="/month"
              >
                /{isYearlyPlan ? "month" : "month"}
              </span>
            </div>
            <div className="pricing__package-desc">
              <p>
                Perfect for growing businesses with <span>20 - 50 users</span>{" "}
                scaling their <span>sales operations</span>.
              </p>
            </div>
          </div>
          <div className="pricing__features-list">
            <ul>
              <li className="active">
                <i className="tji-double-check"></i> Everything in Basic
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Advanced lead automation
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Team performance tracking
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Custom sales pipelines
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Lead assignment system
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Reports & analytics
              </li>
              <li>
                <i className="tji-double-check"></i> API integrations
              </li>
            </ul>
          </div>
          <div className="pricing__btn active">
            <Link href="/contact">
              <div className="btn-text">
                <span>Choose package</span>
              </div>
              <span className="btn-icon">
                <i className="tji-angle-right"></i>
                <i className="tji-angle-right"></i>
              </span>
            </Link>
          </div>
        </div>
      </div>
      <div className="col-xl-4 col-md-6">
        <div className="pricing__box right-swipe">
          <div className="pricing__header">
            <h4 className="pricing__package-name">Enterprise</h4>
            <div className="pricing__package-price">
              <span className="pricing__package-currency">$</span>
              <span
                className="price-number"
                data-year-price="129"
                data-month-price="99"
              >
                {isYearlyPlan ? 5.49 : 5.99}
              </span>
              <span
                className="pricing__package-period period"
                data-year-period="/month"
                data-month-period="/month"
              >
                /{isYearlyPlan ? "month" : "month"}
              </span>
            </div>
            <div className="pricing__package-desc">
              <p>
                Built for enterprises with <span>50+ users</span> handling{" "}
                <span>high-volume lead operations</span>.
              </p>
            </div>
          </div>
          <div className="pricing__features-list">
            <ul>
              <li className="active">
                <i className="tji-double-check"></i> Everything in Business
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Unlimited team members
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Advanced CRM automation
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Multi-branch management
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Priority customer support
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Custom integrations & API
              </li>
              <li className="active">
                <i className="tji-double-check"></i> Real-time analytics
                dashboard
              </li>
            </ul>
          </div>
          <div className="pricing__btn">
            <Link href="/contact">
              <div className="btn-text">
                <span>Choose package</span>
              </div>
              <span className="btn-icon">
                <i className="tji-angle-right"></i>
                <i className="tji-angle-right"></i>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingPlanItems;
