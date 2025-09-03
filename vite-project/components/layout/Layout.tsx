import React from "react";
import { Layout as AntLayout } from "antd";
import Navbar from "./Navbar";
import { BRAND_CONFIG, NAVIGATION, SOCIAL_LINKS, THEME } from "../../constants";

const { Header, Content, Footer } = AntLayout;

interface DEFAULT_LAYOUTProps {
  children: React.ReactNode;
}

const DEFAULT_LAYOUT: React.FC<DEFAULT_LAYOUTProps> = ({ children }) => {
  return (
    <AntLayout
      style={{
        minHeight: "100vh",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <Header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          width: "100%",
          padding: 0,
          background: "white",
          borderBottom: "1px solid #F3F4F8",
          height: "64px",
          boxShadow: "none",
        }}
      >
        <Navbar />
      </Header>

      <Content
        style={{
          padding: "0",
          marginTop: 0,
          background: "#F3F4F8",
        }}
      >
        <div
          style={{
            background: "transparent",
            padding: 0,
            minHeight: "calc(100vh - 64px - 400px)",
          }}
        >
          {children}
        </div>
      </Content>

      <Footer
        style={{
          background: "#101223",
          color: "white",
          borderTop: "none",
          padding: "60px 0 40px 0",
          marginTop: "auto",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          {/* Main Footer Content */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "40px",
              marginBottom: "40px",
            }}
          >
            {/* Company Info */}
            <div style={{ textAlign: "left" }}>
              <h3
                style={{
                  fontSize: "24px",
                  fontWeight: "300",
                  margin: "0 0 16px 0",
                  color: "white",
                  fontFamily: THEME.fonts.primary,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                {BRAND_CONFIG.name}
              </h3>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: "1.6",
                  margin: "0 0 24px 0",
                  color: THEME.colors.text.light,
                  fontFamily: THEME.fonts.primary,
                }}
              >
                {BRAND_CONFIG.description}
              </p>
              <div style={{ display: "flex", gap: "16px" }}>
                <a
                  href="#"
                  style={{
                    color: "#B3B5BD",
                    fontSize: "20px",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#B3B5BD")
                  }
                >
                  📧
                </a>
                <a
                  href="#"
                  style={{
                    color: "#B3B5BD",
                    fontSize: "20px",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#B3B5BD")
                  }
                >
                  📱
                </a>
                <a
                  href="#"
                  style={{
                    color: "#B3B5BD",
                    fontSize: "20px",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#B3B5BD")
                  }
                >
                  💼
                </a>
                <a
                  href="#"
                  style={{
                    color: "#B3B5BD",
                    fontSize: "20px",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#B3B5BD")
                  }
                >
                  🐦
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div style={{ textAlign: "left" }}>
              <h4
                style={{
                  fontSize: "16px",
                  fontWeight: "500",
                  margin: "0 0 20px 0",
                  color: "white",
                  fontFamily: "'Inter', sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Quick Links
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <li>
                  <a
                    href="/about"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    Our Services
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    Blog & Insights
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="/faq"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div style={{ textAlign: "left" }}>
              <h4
                style={{
                  fontSize: "16px",
                  fontWeight: "500",
                  margin: "0 0 20px 0",
                  color: "white",
                  fontFamily: "'Inter', sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Services
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <li>
                  <a
                    href="/services"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    Web Development
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    Mobile Apps
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    Cloud Solutions
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    UI/UX Design
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    style={{
                      color: "#B3B5BD",
                      textDecoration: "none",
                      fontSize: "15px",
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#B3B5BD")
                    }
                  >
                    Consulting
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div style={{ textAlign: "left" }}>
              <h4
                style={{
                  fontSize: "16px",
                  fontWeight: "500",
                  margin: "0 0 20px 0",
                  color: "white",
                  fontFamily: "'Inter', sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Get In Touch
              </h4>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  fontSize: "15px",
                  color: "#B3B5BD",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <div>
                  📍 123 Business St, Suite 100
                  <br />
                  San Francisco, CA 94105
                </div>
                <div>📞 +1 (555) 123-4567</div>
                <div>✉️ hello@yourcompany.com</div>
              </div>
            </div>
          </div>

          {/* Separator Line */}
          <div
            style={{
              borderTop: "1px solid #404252",
              marginBottom: "24px",
            }}
          />

          {/* Bottom Footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <p
                style={{
                  margin: 0,
                  color: "#B3B5BD",
                  fontSize: "14px",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                © 2024 Your Company. All rights reserved.
              </p>
            </div>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              <a
                href="/privacy"
                style={{
                  color: "#B3B5BD",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontFamily: "'Inter', sans-serif",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B3B5BD")}
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                style={{
                  color: "#B3B5BD",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontFamily: "'Inter', sans-serif",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B3B5BD")}
              >
                Terms of Service
              </a>
              <a
                href="/contact"
                style={{
                  color: "#B3B5BD",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontFamily: "'Inter', sans-serif",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B3B5BD")}
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </Footer>
    </AntLayout>
  );
};

export default DEFAULT_LAYOUT;
