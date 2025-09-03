import React from "react";
import { Typography, Row, Col, Divider } from "antd";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import { BRAND_CONFIG, ROUTES } from "../constants";

const { Title, Paragraph } = Typography;

const Privacy: React.FC = () => {
  return (
    <Layout>
      <Section
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information"
        centered
      >
        <Row justify="center">
          <Col xs={24} lg={18}>
            <div style={{ maxWidth: 800, margin: "0 auto" }}>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                <strong>Last updated:</strong> January 15, 2024
              </Paragraph>

              <Title level={3}>1. Introduction</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                Your Company ("we," "our," or "us") is committed to protecting
                your privacy. This Privacy Policy explains how we collect, use,
                disclose, and safeguard your information when you visit our
                website or use our services.
              </Paragraph>

              <Title level={3}>2. Information We Collect</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                We collect information you provide directly to us, such as when
                you:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Fill out contact forms or request quotes</li>
                <li>Subscribe to our newsletter</li>
                <li>Create an account or register for our services</li>
                <li>Communicate with us via email, phone, or chat</li>
                <li>Participate in surveys or feedback forms</li>
              </ul>

              <Title level={4}>Personal Information</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                This may include:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Name and contact information (email, phone, address)</li>
                <li>Company name and job title</li>
                <li>Payment and billing information</li>
                <li>Project requirements and specifications</li>
                <li>Communication preferences</li>
              </ul>

              <Title level={4}>Automatically Collected Information</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                We automatically collect certain information when you visit our
                website:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>IP address and device information</li>
                <li>Browser type and version</li>
                <li>Pages visited and time spent on site</li>
                <li>Referring website or source</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>

              <Title level={3}>3. How We Use Your Information</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                We use the information we collect to:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Provide and improve our services</li>
                <li>Communicate with you about projects and updates</li>
                <li>
                  Send newsletters and marketing materials (with your consent)
                </li>
                <li>Process payments and transactions</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Analyze website usage and improve user experience</li>
                <li>Comply with legal obligations</li>
              </ul>

              <Title level={3}>4. Information Sharing and Disclosure</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                We do not sell, trade, or rent your personal information to
                third parties. We may share your information in the following
                circumstances:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>
                  <strong>Service Providers:</strong> With trusted third-party
                  service providers who assist us in operating our business
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When required by law or
                  to protect our rights and safety
                </li>
                <li>
                  <strong>Business Transfers:</strong> In connection with a
                  merger, acquisition, or sale of assets
                </li>
                <li>
                  <strong>Consent:</strong> With your explicit consent for
                  specific purposes
                </li>
              </ul>

              <Title level={3}>5. Data Security</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                We implement appropriate technical and organizational measures
                to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction. These measures
                include encryption, secure servers, and regular security
                assessments.
              </Paragraph>

              <Title level={3}>6. Your Rights and Choices</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                You have the right to:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Access and review your personal information</li>
                <li>Update or correct inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent for data processing</li>
                <li>Request data portability</li>
              </ul>

              <Title level={3}>7. Cookies and Tracking Technologies</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                We use cookies and similar technologies to:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Provide personalized content and advertisements</li>
                <li>Improve website functionality and performance</li>
              </ul>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                You can control cookie settings through your browser
                preferences, though disabling cookies may affect website
                functionality.
              </Paragraph>

              <Title level={3}>8. Third-Party Links</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                Our website may contain links to third-party websites. We are
                not responsible for the privacy practices or content of these
                external sites. We encourage you to review their privacy
                policies before providing any personal information.
              </Paragraph>

              <Title level={3}>9. Children's Privacy</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                Our services are not intended for children under 13 years of
                age. We do not knowingly collect personal information from
                children under 13. If you believe we have collected information
                from a child under 13, please contact us immediately.
              </Paragraph>

              <Title level={3}>10. International Data Transfers</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                Your information may be transferred to and processed in
                countries other than your own. We ensure appropriate safeguards
                are in place to protect your information in accordance with this
                Privacy Policy.
              </Paragraph>

              <Title level={3}>11. Changes to This Privacy Policy</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                We may update this Privacy Policy from time to time. We will
                notify you of any material changes by posting the new Privacy
                Policy on this page and updating the "Last updated" date. Your
                continued use of our services after such changes constitutes
                acceptance of the updated policy.
              </Paragraph>

              <Title level={3}>12. Contact Us</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                If you have any questions about this Privacy Policy or our
                privacy practices, please contact us:
              </Paragraph>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                <strong>Email:</strong> privacy@yourcompany.com
                <br />
                <strong>Phone:</strong> +1 (555) 123-4567
                <br />
                <strong>Address:</strong> 123 Business St, Suite 100, San
                Francisco, CA 94105
              </Paragraph>

              <Divider />

              <Paragraph
                style={{ fontSize: 14, color: "#666", textAlign: "center" }}
              >
                This Privacy Policy is effective as of January 15, 2024, and
                will remain in effect except with respect to any changes in its
                provisions in the future.
              </Paragraph>
            </div>
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default Privacy;
