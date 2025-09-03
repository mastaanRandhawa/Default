import React from "react";
import { Typography, Button, Space } from "antd";
import { ArrowRightOutlined, PlayCircleOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

interface DEFAULT_HEROProps {
  title: string;
  subtitle?: string;
  description: string;
  primaryAction?: {
    text: string;
    href: string;
  };
  secondaryAction?: {
    text: string;
    href: string;
  };
  backgroundImage?: string;
  showVideo?: boolean;
  videoUrl?: string;
}

const DEFAULT_HERO: React.FC<DEFAULT_HEROProps> = ({
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  backgroundImage,
  showVideo = false,
  videoUrl,
}) => {
  return (
    <div
      style={{
        background: backgroundImage
          ? `linear-gradient(135deg, rgba(16, 18, 35, 0.9) 0%, rgba(40, 42, 58, 0.9) 100%), url(${backgroundImage})`
          : "#101223",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        textAlign: "center",
        padding: "80px 0 60px 0",
        position: "relative",
      }}
    >
      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          {/* Subtitle */}
          {subtitle && (
            <div
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: "20px",
                display: "inline-block",
                padding: "8px 20px",
                marginBottom: "20px",
                border: "1px solid rgba(255,255,255,0.2)",
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                fontSize: "14px",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              {subtitle}
            </div>
          )}

          {/* Main Title */}
          <Title
            level={1}
            style={{
              color: "white",
              marginBottom: "24px",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: "700",
              lineHeight: "1.2",
              letterSpacing: "-0.02em",
              fontFamily: "'Poppins', sans-serif",
              marginTop: subtitle ? "0" : "40px",
            }}
          >
            {title}
          </Title>

          {/* Description */}
          <Paragraph
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              lineHeight: "1.6",
              color: "#B3B5BD",
              marginBottom: "40px",
              maxWidth: "700px",
              marginLeft: "auto",
              marginRight: "auto",
              fontFamily: "'Inter', sans-serif",
              fontWeight: "400",
            }}
          >
            {description}
          </Paragraph>

          {/* Action Buttons */}
          <Space size="large" wrap style={{ marginBottom: "50px" }}>
            {primaryAction && (
              <Button
                type="primary"
                size="large"
                href={primaryAction.href}
                style={{
                  height: "50px",
                  padding: "0 32px",
                  fontSize: "16px",
                  fontWeight: "600",
                  borderRadius: "12px",
                  background: "white",
                  color: "#101223",
                  border: "none",
                  fontFamily: "'Poppins', sans-serif",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.15)";
                }}
              >
                {primaryAction.text}
                <ArrowRightOutlined style={{ marginLeft: "8px" }} />
              </Button>
            )}

            {secondaryAction && (
              <Button
                size="large"
                href={secondaryAction.href}
                style={{
                  height: "50px",
                  padding: "0 32px",
                  fontSize: "16px",
                  fontWeight: "600",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.1)",
                  border: "2px solid rgba(255,255,255,0.3)",
                  color: "white",
                  fontFamily: "'Poppins', sans-serif",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }}
              >
                <PlayCircleOutlined style={{ marginRight: "8px" }} />
                {secondaryAction.text}
              </Button>
            )}
          </Space>

          {/* Trust Indicators */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "40px",
              flexWrap: "wrap",
              marginTop: "40px",
              paddingTop: "30px",
              borderTop: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: "700",
                  marginBottom: "4px",
                  fontFamily: "'Poppins', sans-serif",
                  color: "white",
                }}
              >
                500+
              </div>
              <div
                style={{
                  fontSize: "14px",
                  opacity: 0.8,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: "400",
                  color: "#B3B5BD",
                }}
              >
                Happy Clients
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: "700",
                  marginBottom: "4px",
                  fontFamily: "'Poppins', sans-serif",
                  color: "white",
                }}
              >
                1000+
              </div>
              <div
                style={{
                  fontSize: "14px",
                  opacity: 0.8,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: "400",
                  color: "#B3B5BD",
                }}
              >
                Projects Completed
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: "700",
                  marginBottom: "4px",
                  fontFamily: "'Poppins', sans-serif",
                  color: "white",
                }}
              >
                99.9%
              </div>
              <div
                style={{
                  fontSize: "14px",
                  opacity: 0.8,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: "400",
                  color: "#B3B5BD",
                }}
              >
                Uptime Guarantee
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: "700",
                  marginBottom: "4px",
                  fontFamily: "'Poppins', sans-serif",
                  color: "white",
                }}
              >
                24/7
              </div>
              <div
                style={{
                  fontSize: "14px",
                  opacity: 0.8,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: "400",
                  color: "#B3B5BD",
                }}
              >
                Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DEFAULT_HERO;
