import React from "react";
import { Row, Col, Typography, Space } from "antd";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import ContactForm from "../components/forms/ContactForm";
import { BRAND_CONFIG, ROUTES } from "../constants";

const { Title, Paragraph } = Typography;

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: <PhoneOutlined style={{ fontSize: 24, color: "#1890ff" }} />,
      title: "Phone",
      content: "+1 (555) 123-4567",
      description: "Call us during business hours",
    },
    {
      icon: <MailOutlined style={{ fontSize: 24, color: "#52c41a" }} />,
      title: "Email",
      content: "hello@yourcompany.com",
      description: "We'll respond within 24 hours",
    },
    {
      icon: <EnvironmentOutlined style={{ fontSize: 24, color: "#fa8c16" }} />,
      title: "Office",
      content: "123 Business St, Suite 100",
      description: "San Francisco, CA 94105",
    },
    {
      icon: <ClockCircleOutlined style={{ fontSize: 24, color: "#722ed1" }} />,
      title: "Business Hours",
      content: "Monday - Friday",
      description: "9:00 AM - 6:00 PM PST",
    },
  ];

  return (
    <Layout>
      <Section
        title="Contact Us"
        subtitle="Get in touch with our team. We'd love to hear from you."
        centered
      >
        <Row gutter={[48, 48]}>
          <Col xs={24} lg={12}>
            <Title level={3}>Let's Start a Conversation</Title>
            <Paragraph
              style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
            >
              Whether you have a question about our services, pricing, or
              anything else, our team is ready to answer all your questions.
              Send us a message and we'll respond as soon as possible.
            </Paragraph>

            <Space direction="vertical" size="large" style={{ width: "100%" }}>
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  style={{ display: "flex", alignItems: "flex-start", gap: 16 }}
                >
                  <div style={{ marginTop: 4 }}>{info.icon}</div>
                  <div>
                    <Title level={5} style={{ margin: "0 0 4px 0" }}>
                      {info.title}
                    </Title>
                    <Paragraph
                      style={{ margin: "0 0 4px 0", fontWeight: "bold" }}
                    >
                      {info.content}
                    </Paragraph>
                    <Paragraph type="secondary" style={{ margin: 0 }}>
                      {info.description}
                    </Paragraph>
                  </div>
                </div>
              ))}
            </Space>
          </Col>

          <Col xs={24} lg={12}>
            <ContactForm />
          </Col>
        </Row>
      </Section>

      <Section
        title="Frequently Asked Questions"
        subtitle="Quick answers to common questions"
        background="light"
        centered
      >
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <Title level={4}>How quickly can you start a project?</Title>
            <Paragraph>
              We typically begin projects within 1-2 weeks of contract signing.
              The exact timeline depends on project complexity and current
              availability.
            </Paragraph>
          </Col>

          <Col xs={24} md={12}>
            <Title level={4}>Do you provide ongoing support?</Title>
            <Paragraph>
              Yes, we offer various support packages including maintenance,
              updates, and technical support to ensure your solution continues
              to perform optimally.
            </Paragraph>
          </Col>

          <Col xs={24} md={12}>
            <Title level={4}>What technologies do you use?</Title>
            <Paragraph>
              We use modern, industry-standard technologies including React,
              Node.js, Python, and cloud platforms like AWS, Azure, and Google
              Cloud.
            </Paragraph>
          </Col>

          <Col xs={24} md={12}>
            <Title level={4}>Can you work with our existing systems?</Title>
            <Paragraph>
              Absolutely! We specialize in integrating with existing systems and
              can work with your current technology stack and workflows.
            </Paragraph>
          </Col>
        </Row>
      </Section>

      <Section
        title="Visit Our Office"
        subtitle="Come say hello at our office HQ"
        centered
      >
        <Row justify="center">
          <Col xs={24} md={16} lg={12} style={{ textAlign: "center" }}>
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=300&fit=crop"
              alt="Office building"
              style={{
                width: "100%",
                borderRadius: 12,
                marginBottom: 24,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
            <Title level={4}>123 Business Street, Suite 100</Title>
            <Paragraph style={{ fontSize: 16 }}>
              San Francisco, CA 94105
              <br />
              United States
            </Paragraph>
            <Paragraph style={{ fontSize: 14, color: "#666" }}>
              Located in the heart of San Francisco's tech district, our office
              is easily accessible by public transportation and car.
            </Paragraph>
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default Contact;
