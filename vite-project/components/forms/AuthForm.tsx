import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  message,
  Checkbox,
  Divider,
  Typography,
  Space,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";

const { Title, Text } = Typography;

interface AuthFormData {
  email: string;
  password: string;
  confirmPassword?: string;
  name?: string;
  remember?: boolean;
}

interface DEFAULT_AUTH_FORMProps {
  mode: "login" | "register";
  onSubmit?: (data: AuthFormData) => void;
  title?: string;
  subtitle?: string;
  showRememberMe?: boolean;
  showSocialLogin?: boolean;
}

const DEFAULT_AUTH_FORM: React.FC<DEFAULT_AUTH_FORMProps> = ({
  mode,
  onSubmit,
  title,
  subtitle,
  showRememberMe = true,
  showSocialLogin = false,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const defaultTitle = mode === "login" ? "Welcome Back" : "Create Account";
  const defaultSubtitle =
    mode === "login"
      ? "Sign in to your account to continue"
      : "Join us and start your journey today";

  const handleSubmit = async (values: AuthFormData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (onSubmit) {
        onSubmit(values);
      } else {
        message.success(
          mode === "login"
            ? "Successfully logged in!"
            : "Account created successfully!"
        );
        form.resetFields();
      }
    } catch (error) {
      message.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const validateConfirmPassword = (_: any, value: string) => {
    if (!value || form.getFieldValue("password") === value) {
      return Promise.resolve();
    }
    return Promise.reject(new Error("The two passwords do not match!"));
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <Title level={2}>{title || defaultTitle}</Title>
        <Text type="secondary">{subtitle || defaultSubtitle}</Text>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        {mode === "register" && (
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
        )}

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

        <Form.Item
          name="password"
          label="Password"
          rules={[
            { required: true, message: "Please enter your password" },
            { min: 6, message: "Password must be at least 6 characters" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Enter your password"
            size="large"
            iconRender={(visible) =>
              visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
            }
          />
        </Form.Item>

        {mode === "register" && (
          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password" },
              { validator: validateConfirmPassword },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Confirm your password"
              size="large"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>
        )}

        {showRememberMe && mode === "login" && (
          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>
        )}

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            style={{
              width: "100%",
              height: 48,
              fontSize: 16,
              borderRadius: 8,
            }}
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </Button>
        </Form.Item>

        {showSocialLogin && (
          <>
            <Divider>Or continue with</Divider>
            <Space direction="vertical" style={{ width: "100%" }}>
              <Button
                size="large"
                style={{ width: "100%", height: 48 }}
                icon={<span>G</span>}
              >
                Continue with Google
              </Button>
              <Button
                size="large"
                style={{ width: "100%", height: 48 }}
                icon={<span>f</span>}
              >
                Continue with Facebook
              </Button>
            </Space>
          </>
        )}

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Text type="secondary">
            {mode === "login"
              ? "Don't have an account? "
              : "Already have an account? "}
            <a href={mode === "login" ? "/register" : "/login"}>
              {mode === "login" ? "Sign up" : "Sign in"}
            </a>
          </Text>
        </div>
      </Form>
    </div>
  );
};

export default DEFAULT_AUTH_FORM;
