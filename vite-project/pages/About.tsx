import React from "react";
import { Row, Col, Typography, Avatar, Space } from "antd";
import { TeamOutlined, TrophyOutlined, HeartOutlined } from "@ant-design/icons";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import { BRAND_CONFIG, ROUTES } from "../constants";
import Card from "../components/ui/Card";

const { Title, Paragraph } = Typography;

const About: React.FC = () => {
  const teamMembers = [
    {
      name: "John Doe",
      role: "CEO & Founder",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      description:
        "Visionary leader with 15+ years of experience in technology and business development.",
    },
    {
      name: "Jane Smith",
      role: "CTO",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
      description:
        "Technical expert passionate about building scalable and innovative solutions.",
    },
    {
      name: "Mike Johnson",
      role: "Head of Design",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
      description:
        "Creative designer focused on creating exceptional user experiences.",
    },
    {
      name: "Sarah Wilson",
      role: "Head of Marketing",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      description:
        "Marketing strategist dedicated to building strong customer relationships.",
    },
  ];

  const values = [
    {
      icon: <HeartOutlined style={{ fontSize: 32, color: "#ff4d4f" }} />,
      title: "Customer First",
      description:
        "We put our customers at the heart of everything we do, ensuring their success is our priority.",
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 32, color: "#faad14" }} />,
      title: "Excellence",
      description:
        "We strive for excellence in every aspect of our work, from product development to customer service.",
    },
    {
      icon: <TeamOutlined style={{ fontSize: 32, color: "#52c41a" }} />,
      title: "Collaboration",
      description:
        "We believe in the power of teamwork and collaboration to achieve extraordinary results.",
    },
  ];

  return (
    <Layout>
      <Section
        title="About Us"
        subtitle="Learn more about our story, mission, and the team behind our success"
        centered
      >
        <Row gutter={[48, 48]} align="middle">
          <Col xs={24} lg={12}>
            <Title level={3}>Our Story</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              Founded in 2020, we started with a simple mission: to make
              technology accessible and beneficial for everyone. What began as a
              small team of passionate developers has grown into a company
              serving thousands of customers worldwide.
            </Paragraph>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              Today, we continue to innovate and push boundaries, always keeping
              our customers' needs at the forefront of our development process.
            </Paragraph>
          </Col>
          <Col xs={24} lg={12}>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
              alt="Team collaboration"
              style={{
                width: "100%",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
          </Col>
        </Row>
      </Section>

      <Section
        title="Our Values"
        subtitle="The principles that guide everything we do"
        background="light"
        centered
      >
        <Row gutter={[24, 24]}>
          {values.map((value, index) => (
            <Col xs={24} md={8} key={index}>
              <Card
                title={value.title}
                description={value.description}
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <div style={{ marginBottom: 16 }}>{value.icon}</div>
              </Card>
            </Col>
          ))}
        </Row>
      </Section>

      <Section
        title="Our Team"
        subtitle="Meet the talented people behind our success"
        centered
      >
        <Row gutter={[24, 24]}>
          {teamMembers.map((member, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card
                title={member.name}
                description={member.description}
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <Space
                  direction="vertical"
                  size="middle"
                  style={{ width: "100%" }}
                >
                  <Avatar
                    size={80}
                    src={member.avatar}
                    style={{ margin: "0 auto" }}
                  />
                  <div>
                    <Title level={5} style={{ margin: 0, color: "#1890ff" }}>
                      {member.role}
                    </Title>
                  </div>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      </Section>

      <Section
        title="Our Mission"
        subtitle="Driving innovation and creating value for our customers"
        background="dark"
        centered
      >
        <Row justify="center">
          <Col xs={24} md={16} lg={12} style={{ textAlign: "center" }}>
            <Title level={3} style={{ color: "white", marginBottom: 24 }}>
              To empower businesses with innovative technology solutions that
              drive growth and success.
            </Title>
            <Paragraph
              style={{
                fontSize: 18,
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.6,
              }}
            >
              We believe that technology should be a force for good, making
              businesses more efficient, productive, and successful. Our
              commitment to excellence and customer satisfaction drives
              everything we do.
            </Paragraph>
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default About;
