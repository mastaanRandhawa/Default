import React from "react";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import AuthForm from "../components/forms/AuthForm";

const Login: React.FC = () => {
  return (
    <Layout>
      <Section
        title="Sign In"
        subtitle="Welcome back! Please sign in to your account"
        centered
        padding="large"
      >
        <AuthForm mode="login" showRememberMe={true} showSocialLogin={true} />
      </Section>
    </Layout>
  );
};

export default Login;
