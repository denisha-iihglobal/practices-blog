export const footerData = [
  {
    title: "Products",
    links: [
      { label: "AI Assistant", href: "/ai-assistant" },
      { label: "AI Image Generator", href: "/ai-image-generator" },
      { label: "AI Video Generator", href: "/ai-video-generator" },
      { label: "AI Voice Generator", href: "/ai-voice-generator" },
      { label: "API", href: "/api" },
      { label: "Android", href: "/android" },
      { label: "iOS", href: "/ios" },
      { label: "All Freepik tools", href: "/tools" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Sell content", href: "/sell-content" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "FAQ", href: "/faq" },
      { label: "AI Suite documentation", href: "/docs" },
      { label: "Terms of use", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Cookies policy", href: "/cookies" },
      { label: "Cookies Settings", href: "/cookie-settings" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Search trends", href: "/trends" },
      { label: "Blog", href: "/blog" },
      { label: "Events", href: "/events" },
      { label: "Magnific", href: "/magnific" },
      { label: "Slidesgo", href: "/slidesgo" },
      { label: "Help center", href: "/help" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wrapper">
        {/* Logo */}
        <div className="footer-logo">MyShop</div>

        {/* Sections */}
        <div className="footer-sections">
          {footerData.map((section) => (
            <div key={section.title} className="footer-section">
              <h4 className="footer-title">{section.title}</h4>
              <ul className="footer-links">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Get in touch */}
          <div className="footer-section">
            <h4 className="footer-title">Get in touch</h4>

            <div className="social-icons">
              <span>f</span>
              <span>X</span>
              <span>P</span>
              <span>IG</span>
              <span>YT</span>
              <span>IN</span>
            </div>

            <button className="language-btn">
              English <span>▾</span>
            </button>

            <p className="copyright">
              Copyright © 2010–2026 Freepik Company S.L.U.
              <br />
              All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
