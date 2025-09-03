import React from "react";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import AuthForm from "../components/forms/AuthForm";

const Register: React.FC = () => {
  return (
    <Layout>
      <Section
        title="Create Account"
        subtitle="Join us and start your journey today"
        centered
        padding="large"
      >
        <AuthForm mode="register" showSocialLogin={true} />
      </Section>
    </Layout>
  );
};

export default Register;
