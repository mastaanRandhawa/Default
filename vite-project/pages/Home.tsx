import React from "react";
import {
  Row,
  Col,
  Typography,
  Space,
  Button,
  Avatar,
  Tag,
  Card as AntCard,
} from "antd";
import {
  RocketOutlined,
  SafetyOutlined,
  CustomerServiceOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined,
  StarOutlined,
  ArrowRightOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import Layout from "../components/layout/Layout";
import Hero from "../components/ui/Hero";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import { BRAND_CONFIG, FEATURES, TESTIMONIALS, ROUTES } from "../constants";

const { Title, Paragraph } = Typography;

const Home: React.FC = () => {
  const features = [
    {
      icon: <RocketOutlined style={{ fontSize: 40, color: "#5B5D6B" }} />,
      title: FEATURES.performance.title,
      description: FEATURES.performance.description,
      benefits: FEATURES.performance.benefits,
      actions: [{ text: "Learn More", href: ROUTES.services }],
    },
    {
      icon: <SafetyOutlined style={{ fontSize: 40, color: "#5B5D6B" }} />,
      title: FEATURES.security.title,
      description: FEATURES.security.description,
      benefits: FEATURES.security.benefits,
      actions: [{ text: "Security Details", href: ROUTES.about }],
    },
    {
      icon: (
        <CustomerServiceOutlined style={{ fontSize: 40, color: "#5B5D6B" }} />
      ),
      title: FEATURES.support.title,
      description: FEATURES.support.description,
      benefits: FEATURES.support.benefits,
      actions: [{ text: "Contact Support", href: ROUTES.contact }],
    },
    {
      icon: <ThunderboltOutlined style={{ fontSize: 40, color: "#5B5D6B" }} />,
      title: FEATURES.integration.title,
      description: FEATURES.integration.description,
      benefits: FEATURES.integration.benefits,
      actions: [{ text: "Get Started", href: ROUTES.register }],
    },
  ];

  const testimonials = TESTIMONIALS;

  const stats = [
    {
      number: "500+",
      label: "Happy Clients",
      description: "Trusted by businesses worldwide",
    },
    {
      number: "1000+",
      label: "Projects Completed",
      description: "Successfully delivered solutions",
    },
    {
      number: "99.9%",
      label: "Uptime Guarantee",
      description: "Reliable and consistent performance",
    },
    {
      number: "24/7",
      label: "Support Available",
      description: "Always here when you need us",
    },
  ];

  return (
    <Layout>
      <Hero
        title="Transform Your Business with Cutting-Edge Technology Solutions"
        subtitle="Innovation Meets Excellence"
        description="We help businesses of all sizes leverage the power of modern technology to drive growth, improve efficiency, and create exceptional user experiences. From custom web applications to mobile solutions, we deliver results that matter."
        primaryAction={{ text: "Start Your Project", href: ROUTES.contact }}
        secondaryAction={{ text: "View Our Work", href: ROUTES.services }}
        showVideo={true}
        videoUrl="https://example.com/demo-video"
      />

      {/* Features Section */}
      <Section
        title="Why Leading Companies Choose Us"
        subtitle="We combine technical expertise with business acumen to deliver solutions that drive real results"
        background="light"
        centered
        padding="large"
      >
        <Row gutter={[32, 32]}>
          {features.map((feature, index) => (
            <Col xs={24} lg={12} key={index}>
              <AntCard
                hoverable
                style={{
                  height: "100%",
                  borderRadius: "12px",
                  border: "1px solid #D2D4DA",
                  background: "white",
                  boxShadow: "0 2px 8px rgba(16, 18, 35, 0.06)",
                  transition: "all 0.3s ease",
                }}
                bodyStyle={{
                  padding: "32px",
                }}
              >
                <div style={{ marginBottom: "24px" }}>{feature.icon}</div>
                <Title
                  level={3}
                  style={{
                    marginBottom: "16px",
                    fontSize: "24px",
                    fontWeight: "600",
                    fontFamily: "'Poppins', sans-serif",
                    color: "#101223",
                  }}
                >
                  {feature.title}
                </Title>
                <Paragraph
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#5B5D6B",
                    marginBottom: "24px",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: "400",
                  }}
                >
                  {feature.description}
                </Paragraph>

                <div style={{ marginBottom: "24px" }}>
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <div
                      key={benefitIndex}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "8px",
                        fontSize: "14px",
                        color: "#5B5D6B",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      <CheckCircleOutlined
                        style={{
                          color: "#5B5D6B",
                          marginRight: "8px",
                          fontSize: "16px",
                        }}
                      />
                      {benefit}
                    </div>
                  ))}
                </div>

                <Button
                  type="primary"
                  style={{
                    background: "#101223",
                    border: "1px solid #101223",
                    borderRadius: "8px",
                    height: "40px",
                    fontWeight: "500",
                    fontSize: "14px",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                  href={feature.actions[0].href}
                >
                  {feature.actions[0].text}
                  <ArrowRightOutlined style={{ marginLeft: "8px" }} />
                </Button>
              </AntCard>
            </Col>
          ))}
        </Row>
      </Section>

      {/* Stats Section */}
      <Section background="white" padding="large">
        <Row gutter={[24, 24]} justify="center">
          {stats.map((stat, index) => (
            <Col xs={12} md={6} key={index} style={{ textAlign: "center" }}>
              <div
                style={{
                  background: "white",
                  padding: "32px 20px",
                  borderRadius: "12px",
                  border: "1px solid #D2D4DA",
                  boxShadow: "0 2px 8px rgba(16, 18, 35, 0.06)",
                }}
              >
                <div
                  style={{
                    fontSize: "36px",
                    fontWeight: "700",
                    marginBottom: "8px",
                    lineHeight: "1",
                    fontFamily: "'Poppins', sans-serif",
                    color: "#101223",
                  }}
                >
                  {stat.number}
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    marginBottom: "4px",
                    fontFamily: "'Poppins', sans-serif",
                    color: "#101223",
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: "#5B5D6B",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {stat.description}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Section>

      {/* Testimonials Section */}
      <Section
        title="What Our Clients Say"
        subtitle="Don't just take our word for it - hear from the businesses we've helped succeed"
        background="light"
        centered
        padding="large"
      >
        <Row gutter={[24, 24]}>
          {testimonials.map((testimonial, index) => (
            <Col xs={24} md={8} key={index}>
              <AntCard
                style={{
                  height: "100%",
                  borderRadius: "12px",
                  border: "1px solid #D2D4DA",
                  background: "white",
                  boxShadow: "0 2px 8px rgba(16, 18, 35, 0.06)",
                }}
                bodyStyle={{
                  padding: "32px",
                }}
              >
                <div style={{ marginBottom: "20px" }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarOutlined
                      key={i}
                      style={{
                        color: "#faad14",
                        fontSize: "18px",
                        marginRight: "4px",
                      }}
                    />
                  ))}
                </div>

                <Paragraph
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#101223",
                    fontStyle: "italic",
                    marginBottom: "24px",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: "400",
                  }}
                >
                  "{testimonial.content}"
                </Paragraph>

                <div style={{ display: "flex", alignItems: "center" }}>
                  <Avatar
                    size={48}
                    src={testimonial.avatar}
                    style={{
                      marginRight: "16px",
                      border: "2px solid #D2D4DA",
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontWeight: "600",
                        fontSize: "16px",
                        color: "#101223",
                        fontFamily: "'Poppins', sans-serif",
                        marginBottom: "4px",
                      }}
                    >
                      {testimonial.name}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#5B5D6B",
                        marginBottom: "8px",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {testimonial.role}
                    </div>
                    <Tag
                      color="default"
                      style={{
                        fontSize: "12px",
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: "500",
                        borderRadius: "6px",
                        padding: "2px 8px",
                        border: "1px solid #D2D4DA",
                        background: "white",
                        color: "#5B5D6B",
                      }}
                    >
                      {testimonial.company}
                    </Tag>
                  </div>
                </div>
              </AntCard>
            </Col>
          ))}
        </Row>
      </Section>

      {/* CTA Section */}
      <Section
        title="Ready to Transform Your Business?"
        subtitle="Join hundreds of companies that have already taken their digital presence to the next level"
        centered
        padding="large"
        background="white"
      >
        <Row justify="center">
          <Col xs={24} md={16} lg={12} style={{ textAlign: "center" }}>
            <Title
              level={3}
              style={{
                marginBottom: "24px",
                fontSize: "32px",
                fontWeight: "600",
                color: "#101223",
                fontFamily: "'Poppins', sans-serif",
                lineHeight: "1.3",
              }}
            >
              Start Your Digital Transformation Today
            </Title>
            <Paragraph
              style={{
                fontSize: "18px",
                lineHeight: "1.6",
                color: "#5B5D6B",
                marginBottom: "40px",
                fontFamily: "'Inter', sans-serif",
                fontWeight: "400",
              }}
            >
              Get a free consultation and discover how our expertise can help
              you achieve your business goals. No commitment required - just
              honest advice and actionable insights.
            </Paragraph>

            <Space size="large" wrap>
              <Button
                type="primary"
                size="large"
                href="/contact"
                style={{
                  height: "50px",
                  padding: "0 32px",
                  fontSize: "16px",
                  fontWeight: "600",
                  borderRadius: "8px",
                  background: "#101223",
                  border: "1px solid #101223",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Get Free Consultation
                <ArrowRightOutlined style={{ marginLeft: "8px" }} />
              </Button>

              <Button
                size="large"
                href="/services"
                style={{
                  height: "50px",
                  padding: "0 32px",
                  fontSize: "16px",
                  fontWeight: "600",
                  borderRadius: "8px",
                  border: "2px solid #101223",
                  color: "#101223",
                  background: "transparent",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <PlayCircleOutlined style={{ marginRight: "8px" }} />
                Watch Demo
              </Button>
            </Space>

            <div
              style={{
                marginTop: "40px",
                padding: "24px",
                background: "#F3F4F8",
                borderRadius: "12px",
                border: "1px solid #D2D4DA",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "24px",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#5B5D6B",
                      marginBottom: "4px",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: "500",
                    }}
                  >
                    Free Trial
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#101223",
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    14 Days
                  </div>
                </div>
                <div
                  style={{
                    width: "1px",
                    height: "40px",
                    background: "#D2D4DA",
                  }}
                />
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#5B5D6B",
                      marginBottom: "4px",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: "500",
                    }}
                  >
                    No Credit Card
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#101223",
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    Required
                  </div>
                </div>
                <div
                  style={{
                    width: "1px",
                    height: "40px",
                    background: "#D2D4DA",
                  }}
                />
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#5B5D6B",
                      marginBottom: "4px",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: "500",
                    }}
                  >
                    Cancel Anytime
                  </div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#101223",
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    No Questions
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default Home;
