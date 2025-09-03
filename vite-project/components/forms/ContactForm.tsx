import React, { useState } from "react";
import { Form, Input, Button, message, Row, Col, Typography } from "antd";
import {
  SendOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

const { TextArea } = Input;
const { Title } = Typography;

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

interface DEFAULT_CONTACT_FORMProps {
  onSubmit?: (data: ContactFormData) => void;
  title?: string;
  subtitle?: string;
}

const DEFAULT_CONTACT_FORM: React.FC<DEFAULT_CONTACT_FORMProps> = ({
  onSubmit,
  title = "Get in Touch",
  subtitle = "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: ContactFormData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (onSubmit) {
        onSubmit(values);
      } else {
        message.success(
          "Thank you for your message! We'll get back to you soon."
        );
        form.resetFields();
      }
    } catch (error) {
      message.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <Title level={2}>{title}</Title>
        <Title level={5} type="secondary" style={{ fontWeight: "normal" }}>
          {subtitle}
        </Title>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: "Please enter your name" }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter your full name"
                size="large"
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="Enter your email address"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item name="phone" label="Phone Number (Optional)">
              <Input
                prefix={<PhoneOutlined />}
                placeholder="Enter your phone number"
                size="large"
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              name="subject"
              label="Subject"
              rules={[{ required: true, message: "Please enter a subject" }]}
            >
              <Input placeholder="What is this about?" size="large" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="message"
          label="Message"
          rules={[{ required: true, message: "Please enter your message" }]}
        >
          <TextArea
            rows={6}
            placeholder="Tell us more about your inquiry..."
            style={{ resize: "vertical" }}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            icon={<SendOutlined />}
            style={{
              width: "100%",
              height: 48,
              fontSize: 16,
              borderRadius: 8,
            }}
          >
            Send Message
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default DEFAULT_CONTACT_FORM;
