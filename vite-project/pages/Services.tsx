import React from "react";
import { Row, Col, Typography, Tag, Space, Button } from "antd";
import { CheckOutlined, StarOutlined } from "@ant-design/icons";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import { BRAND_CONFIG, ROUTES } from "../constants";

const { Title, Paragraph } = Typography;

const Services: React.FC = () => {
  const services = [
    {
      title: "Web Development",
      description:
        "Custom web applications built with modern technologies and best practices.",
      features: [
        "React/Next.js",
        "Node.js Backend",
        "Database Design",
        "API Integration",
        "Performance Optimization",
      ],
      price: "$5,000+",
      popular: false,
    },
    {
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications for iOS and Android.",
      features: [
        "React Native",
        "Native iOS/Android",
        "Push Notifications",
        "Offline Support",
        "App Store Deployment",
      ],
      price: "$8,000+",
      popular: true,
    },
    {
      title: "Cloud Solutions",
      description:
        "Scalable cloud infrastructure and DevOps solutions for your business.",
      features: [
        "AWS/Azure/GCP",
        "CI/CD Pipelines",
        "Monitoring & Logging",
        "Security Setup",
        "24/7 Support",
      ],
      price: "$3,000+",
      popular: false,
    },
    {
      title: "UI/UX Design",
      description:
        "Beautiful and intuitive user interfaces designed for optimal user experience.",
      features: [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Design Systems",
        "User Testing",
      ],
      price: "$2,500+",
      popular: false,
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for small businesses and startups",
      features: [
        "Up to 5 users",
        "Basic analytics",
        "Email support",
        "10GB storage",
        "Basic integrations",
      ],
      buttonText: "Start Free Trial",
      popular: false,
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      description: "Ideal for growing businesses",
      features: [
        "Up to 25 users",
        "Advanced analytics",
        "Priority support",
        "100GB storage",
        "Advanced integrations",
        "Custom branding",
      ],
      buttonText: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$299",
      period: "/month",
      description: "For large organizations",
      features: [
        "Unlimited users",
        "Custom analytics",
        "24/7 phone support",
        "Unlimited storage",
        "Custom integrations",
        "White-label solution",
        "Dedicated account manager",
      ],
      buttonText: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <Layout>
      <Section
        title="Our Services"
        subtitle="Comprehensive solutions to help your business grow"
        centered
      >
        <Row gutter={[24, 24]}>
          {services.map((service, index) => (
            <Col xs={24} lg={12} key={index}>
              <Card
                title={service.title}
                description={service.description}
                hoverable
                style={{ height: "100%" }}
                actions={[
                  { text: "Learn More", href: ROUTES.contact },
                  { text: "Get Quote", href: ROUTES.contact, type: "primary" },
                ]}
              >
                <div style={{ marginBottom: 16 }}>
                  <Space
                    direction="vertical"
                    size="small"
                    style={{ width: "100%" }}
                  >
                    <div>
                      <Tag
                        color={service.popular ? "gold" : "blue"}
                        style={{ marginBottom: 8 }}
                      >
                        {service.popular && (
                          <StarOutlined style={{ marginRight: 4 }} />
                        )}
                        {service.popular ? "Most Popular" : "Available"}
                      </Tag>
                      <Title
                        level={4}
                        style={{ margin: "8px 0", color: "#1890ff" }}
                      >
                        {service.price}
                      </Title>
                    </div>
                    <div>
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            marginBottom: 4,
                          }}
                        >
                          <CheckOutlined
                            style={{ color: "#52c41a", marginRight: 8 }}
                          />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </Space>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Section>

      <Section
        title="Pricing Plans"
        subtitle="Choose the perfect plan for your business needs"
        background="light"
        centered
      >
        <Row gutter={[24, 24]}>
          {pricingPlans.map((plan, index) => (
            <Col xs={24} md={8} key={index}>
              <Card
                title={plan.name}
                description={plan.description}
                hoverable
                style={{
                  height: "100%",
                  border: plan.popular ? "2px solid #1890ff" : undefined,
                  position: "relative",
                }}
              >
                {plan.popular && (
                  <Tag
                    color="gold"
                    style={{
                      position: "absolute",
                      top: -12,
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 1,
                    }}
                  >
                    <StarOutlined style={{ marginRight: 4 }} />
                    Most Popular
                  </Tag>
                )}

                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  <Title level={2} style={{ margin: "16px 0 8px 0" }}>
                    {plan.price}
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: "normal",
                        color: "#666",
                      }}
                    >
                      {plan.period}
                    </span>
                  </Title>
                </div>

                <div style={{ marginBottom: 24 }}>
                  {plan.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 8,
                      }}
                    >
                      <CheckOutlined
                        style={{ color: "#52c41a", marginRight: 8 }}
                      />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  type={plan.popular ? "primary" : "default"}
                  size="large"
                  block
                  href="/contact"
                  style={{ height: 48, fontSize: 16 }}
                >
                  {plan.buttonText}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </Section>

      <Section
        title="Why Choose Our Services?"
        subtitle="We deliver exceptional results that drive real business value"
        centered
      >
        <Row gutter={[48, 48]} align="middle">
          <Col xs={24} lg={12}>
            <Title level={3}>Expert Team</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              Our team consists of experienced developers, designers, and
              consultants who are passionate about delivering high-quality
              solutions.
            </Paragraph>

            <Title level={3}>Proven Process</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              We follow industry best practices and proven methodologies to
              ensure your project is delivered on time and within budget.
            </Paragraph>

            <Title level={3}>Ongoing Support</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              We don't just build your solution - we support it long-term with
              maintenance, updates, and technical support.
            </Paragraph>
          </Col>
          <Col xs={24} lg={12}>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop"
              alt="Team working"
              style={{
                width: "100%",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default Services;
