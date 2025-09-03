import React from "react";
import { Row, Col, Typography } from "antd";

const { Title } = Typography;

interface DEFAULT_SECTIONProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  background?: "white" | "light" | "dark";
  padding?: "small" | "medium" | "large";
  maxWidth?: number;
  centered?: boolean;
}

const DEFAULT_SECTION: React.FC<DEFAULT_SECTIONProps> = ({
  children,
  title,
  subtitle,
  background = "white",
  padding = "medium",
  maxWidth = 1200,
  centered = false,
}) => {
  const getBackgroundColor = () => {
    switch (background) {
      case "light":
        return "#f5f5f5";
      case "dark":
        return "#001529";
      default:
        return "#ffffff";
    }
  };

  const getPadding = () => {
    switch (padding) {
      case "small":
        return "32px 0";
      case "large":
        return "80px 0";
      default:
        return "48px 0";
    }
  };

  const getTextColor = () => {
    return background === "dark" ? "white" : "inherit";
  };

  return (
    <section
      style={{
        backgroundColor: getBackgroundColor(),
        padding: getPadding(),
        width: "100%",
      }}
    >
      <div
        style={{
          maxWidth: maxWidth,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {(title || subtitle) && (
          <Row
            justify={centered ? "center" : "start"}
            style={{ marginBottom: 48 }}
          >
            <Col xs={24} md={centered ? 16 : 24}>
              {title && (
                <Title
                  level={2}
                  style={{
                    textAlign: centered ? "center" : "left",
                    color: getTextColor(),
                    marginBottom: subtitle ? 16 : 0,
                  }}
                >
                  {title}
                </Title>
              )}
              {subtitle && (
                <Title
                  level={4}
                  type="secondary"
                  style={{
                    textAlign: centered ? "center" : "left",
                    color: getTextColor(),
                    fontWeight: "normal",
                    marginBottom: 0,
                  }}
                >
                  {subtitle}
                </Title>
              )}
            </Col>
          </Row>
        )}

        {children}
      </div>
    </section>
  );
};

export default DEFAULT_SECTION;
