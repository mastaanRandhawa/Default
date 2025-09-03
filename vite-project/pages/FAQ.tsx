import React from "react";
import { Collapse, Typography, Row, Col, Space } from "antd";
import { QuestionCircleOutlined, MessageOutlined } from "@ant-design/icons";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import { BRAND_CONFIG, ROUTES } from "../constants";

const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

const FAQ: React.FC = () => {
  const faqData = [
    {
      category: "General",
      questions: [
        {
          question: "What services do you offer?",
          answer:
            "We offer a comprehensive range of services including web development, mobile app development, cloud solutions, UI/UX design, and ongoing support and maintenance. Our team specializes in modern technologies and can handle projects of any size.",
        },
        {
          question: "How long does a typical project take?",
          answer:
            "Project timelines vary depending on complexity and scope. A simple website might take 2-4 weeks, while a complex web application could take 3-6 months. We provide detailed timelines during the planning phase and keep you updated throughout the process.",
        },
        {
          question: "Do you provide ongoing support after launch?",
          answer:
            "Yes, we offer various support packages including maintenance, updates, bug fixes, and technical support. We believe in building long-term relationships with our clients and ensuring their solutions continue to perform optimally.",
        },
      ],
    },
    {
      category: "Pricing & Payment",
      questions: [
        {
          question: "What are your pricing models?",
          answer:
            "We offer flexible pricing models including fixed-price projects, time and materials, and ongoing retainer agreements. We provide detailed quotes based on your specific requirements and can work within your budget constraints.",
        },
        {
          question: "Do you require upfront payment?",
          answer:
            "We typically require a 50% deposit to begin work, with the remaining balance due upon project completion. For larger projects, we can arrange milestone-based payments. We accept various payment methods including credit cards, bank transfers, and digital payments.",
        },
        {
          question: "Can you work within my budget?",
          answer:
            "Absolutely! We understand that every business has different budget constraints. We work closely with you to find solutions that meet your needs while staying within your budget. We can suggest alternatives and optimizations to help reduce costs.",
        },
      ],
    },
    {
      category: "Technology & Development",
      questions: [
        {
          question: "What technologies do you use?",
          answer:
            "We use modern, industry-standard technologies including React, Next.js, Node.js, Python, and cloud platforms like AWS, Azure, and Google Cloud. We choose the best technology stack for each project based on requirements, scalability needs, and budget.",
        },
        {
          question: "Can you work with my existing systems?",
          answer:
            "Yes, we specialize in integrating with existing systems and can work with your current technology stack. We can build APIs, integrate with third-party services, and ensure seamless communication between different systems.",
        },
        {
          question: "Do you provide hosting and domain services?",
          answer:
            "Yes, we can handle hosting setup, domain registration, SSL certificates, and ongoing server management. We work with reliable hosting providers and can recommend the best options for your specific needs.",
        },
      ],
    },
    {
      category: "Project Management",
      questions: [
        {
          question: "How do you communicate during projects?",
          answer:
            "We use various communication tools including email, phone, video calls, and project management platforms. We provide regular updates, schedule check-ins, and are always available to answer questions or address concerns.",
        },
        {
          question: "Can I make changes during development?",
          answer:
            "Yes, we understand that requirements can evolve during development. We build flexibility into our process and can accommodate changes. However, major changes may affect timeline and cost, which we discuss transparently.",
        },
        {
          question: "What happens if I'm not satisfied with the work?",
          answer:
            "Your satisfaction is our priority. We work closely with you throughout the project to ensure the final product meets your expectations. If you're not satisfied, we'll work to address any issues and make necessary adjustments.",
        },
      ],
    },
  ];

  return (
    <Layout>
      <Section
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our services and processes"
        centered
      >
        <Row gutter={[48, 48]}>
          <Col xs={24} lg={16}>
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex} style={{ marginBottom: 48 }}>
                <Title level={3} style={{ marginBottom: 24, color: "#1890ff" }}>
                  {category.category}
                </Title>
                <Collapse
                  accordion
                  expandIconPosition="end"
                  style={{
                    background: "#fff",
                    border: "1px solid #f0f0f0",
                    borderRadius: 8,
                  }}
                >
                  {category.questions.map((item, questionIndex) => (
                    <Panel
                      header={
                        <span style={{ fontWeight: 500, fontSize: 16 }}>
                          {item.question}
                        </span>
                      }
                      key={`${categoryIndex}-${questionIndex}`}
                    >
                      <Paragraph
                        style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}
                      >
                        {item.answer}
                      </Paragraph>
                    </Panel>
                  ))}
                </Collapse>
              </div>
            ))}
          </Col>

          <Col xs={24} lg={8}>
            <div
              style={{
                background: "#f8f9fa",
                padding: 32,
                borderRadius: 12,
                border: "1px solid #e9ecef",
                position: "sticky",
                top: 24,
              }}
            >
              <Title level={4} style={{ marginBottom: 16 }}>
                <QuestionCircleOutlined
                  style={{ marginRight: 8, color: "#1890ff" }}
                />
                Still Have Questions?
              </Title>
              <Paragraph style={{ marginBottom: 24, lineHeight: 1.6 }}>
                Can't find the answer you're looking for? Our team is here to
                help. Get in touch with us and we'll respond as soon as
                possible.
              </Paragraph>

              <Space direction="vertical" style={{ width: "100%" }}>
                <a href="/contact" style={{ textDecoration: "none" }}>
                  <button
                    style={{
                      background: "#1890ff",
                      color: "white",
                      border: "none",
                      padding: "12px 24px",
                      borderRadius: 6,
                      fontSize: 16,
                      cursor: "pointer",
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    <MessageOutlined />
                    Contact Support
                  </button>
                </a>

                <a
                  href="mailto:support@yourcompany.com"
                  style={{ textDecoration: "none" }}
                >
                  <button
                    style={{
                      background: "transparent",
                      color: "#1890ff",
                      border: "1px solid #1890ff",
                      padding: "12px 24px",
                      borderRadius: 6,
                      fontSize: 16,
                      cursor: "pointer",
                      width: "100%",
                    }}
                  >
                    Email Us
                  </button>
                </a>
              </Space>

              <div
                style={{
                  marginTop: 24,
                  paddingTop: 24,
                  borderTop: "1px solid #e9ecef",
                }}
              >
                <Title level={5} style={{ marginBottom: 8 }}>
                  Quick Contact
                </Title>
                <Paragraph style={{ margin: "4px 0", fontSize: 14 }}>
                  📞 +1 (555) 123-4567
                </Paragraph>
                <Paragraph style={{ margin: "4px 0", fontSize: 14 }}>
                  📧 support@yourcompany.com
                </Paragraph>
                <Paragraph style={{ margin: "4px 0", fontSize: 14 }}>
                  🕒 Mon-Fri 9AM-6PM PST
                </Paragraph>
              </div>
            </div>
          </Col>
        </Row>
      </Section>

      <Section
        title="Common Topics"
        subtitle="Quick links to popular questions and resources"
        background="light"
        centered
      >
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={12} md={8}>
            <div
              style={{
                background: "#fff",
                padding: 24,
                borderRadius: 8,
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <Title level={4}>Getting Started</Title>
              <Paragraph>
                New to our services? Learn about our process and how we can help
                your business.
              </Paragraph>
              <a
                href="/services"
                style={{ color: "#1890ff", textDecoration: "none" }}
              >
                Learn More →
              </a>
            </div>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <div
              style={{
                background: "#fff",
                padding: 24,
                borderRadius: 8,
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <Title level={4}>Pricing Guide</Title>
              <Paragraph>
                Understand our pricing structure and find the perfect plan for
                your needs.
              </Paragraph>
              <a
                href="/services"
                style={{ color: "#1890ff", textDecoration: "none" }}
              >
                View Pricing →
              </a>
            </div>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <div
              style={{
                background: "#fff",
                padding: 24,
                borderRadius: 8,
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <Title level={4}>Support Center</Title>
              <Paragraph>
                Access our knowledge base, tutorials, and technical
                documentation.
              </Paragraph>
              <a
                href="/blog"
                style={{ color: "#1890ff", textDecoration: "none" }}
              >
                Visit Support →
              </a>
            </div>
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default FAQ;
