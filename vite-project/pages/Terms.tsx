import React from "react";
import { Typography, Row, Col, Divider } from "antd";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import { BRAND_CONFIG, ROUTES } from "../constants";

const { Title, Paragraph } = Typography;

const Terms: React.FC = () => {
  return (
    <Layout>
      <Section
        title="Terms of Service"
        subtitle="Please read these terms carefully before using our services"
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

              <Title level={3}>1. Acceptance of Terms</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                By accessing and using the services provided by Your Company
                ("we," "our," or "us"), you accept and agree to be bound by the
                terms and provision of this agreement. If you do not agree to
                abide by the above, please do not use this service.
              </Paragraph>

              <Title level={3}>2. Description of Service</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                We provide web development, mobile app development, cloud
                solutions, UI/UX design, and related technology services. Our
                services include but are not limited to:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Custom software development</li>
                <li>Website design and development</li>
                <li>Mobile application development</li>
                <li>Cloud infrastructure and DevOps services</li>
                <li>UI/UX design and consulting</li>
                <li>Technical support and maintenance</li>
              </ul>

              <Title level={3}>3. User Accounts and Registration</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                To access certain features of our services, you may be required
                to create an account. You agree to:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain and update your account information</li>
                <li>Keep your account credentials secure and confidential</li>
                <li>
                  Accept responsibility for all activities under your account
                </li>
                <li>Notify us immediately of any unauthorized use</li>
              </ul>

              <Title level={3}>4. Payment Terms</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                Payment terms for our services are as follows:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>50% deposit required to begin work on new projects</li>
                <li>Remaining balance due upon project completion</li>
                <li>Recurring services billed monthly or as agreed</li>
                <li>Late payments may result in service suspension</li>
                <li>All fees are non-refundable unless otherwise specified</li>
              </ul>

              <Title level={3}>5. Project Terms and Deliverables</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                For custom development projects:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>
                  Project scope and deliverables will be defined in a separate
                  agreement
                </li>
                <li>Timelines are estimates and may be subject to change</li>
                <li>
                  Client feedback and approval required at designated milestones
                </li>
                <li>Final deliverables provided upon full payment</li>
                <li>
                  Source code ownership transferred upon project completion
                </li>
              </ul>

              <Title level={3}>6. Intellectual Property Rights</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                Intellectual property ownership is as follows:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>
                  <strong>Client Content:</strong> You retain ownership of
                  content you provide
                </li>
                <li>
                  <strong>Custom Work:</strong> You own custom work created for
                  your project
                </li>
                <li>
                  <strong>Our IP:</strong> We retain rights to our proprietary
                  tools and frameworks
                </li>
                <li>
                  <strong>Third-Party:</strong> Third-party licenses and terms
                  apply to their components
                </li>
              </ul>

              <Title level={3}>7. Acceptable Use Policy</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                You agree not to use our services to:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Transmit harmful, offensive, or inappropriate content</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with service availability or performance</li>
                <li>Use services for illegal or fraudulent activities</li>
              </ul>

              <Title level={3}>8. Privacy and Data Protection</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                Your privacy is important to us. Our collection and use of
                personal information is governed by our Privacy Policy, which is
                incorporated into these Terms of Service by reference.
              </Paragraph>

              <Title level={3}>9. Limitation of Liability</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                To the maximum extent permitted by law:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>We provide services "as is" without warranties</li>
                <li>
                  We are not liable for indirect, incidental, or consequential
                  damages
                </li>
                <li>
                  Our total liability is limited to amounts paid for services
                </li>
                <li>
                  We are not responsible for third-party actions or content
                </li>
              </ul>

              <Title level={3}>10. Indemnification</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                You agree to indemnify and hold us harmless from any claims,
                damages, or expenses arising from your use of our services,
                violation of these terms, or infringement of third-party rights.
              </Paragraph>

              <Title level={3}>11. Termination</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                Either party may terminate this agreement:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>With written notice for convenience</li>
                <li>Immediately for material breach</li>
                <li>Upon completion of contracted services</li>
                <li>For violation of acceptable use policies</li>
              </ul>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                Upon termination, you must cease using our services and return
                any confidential information.
              </Paragraph>

              <Title level={3}>12. Dispute Resolution</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                Any disputes arising from these terms will be resolved through:
              </Paragraph>
              <ul style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                <li>Good faith negotiation between parties</li>
                <li>Mediation if negotiation fails</li>
                <li>Binding arbitration in accordance with applicable rules</li>
                <li>Legal action only as a last resort</li>
              </ul>

              <Title level={3}>13. Governing Law</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                These terms are governed by the laws of the State of California,
                United States. Any legal proceedings will be brought in the
                courts of San Francisco County, California.
              </Paragraph>

              <Title level={3}>14. Severability</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                If any provision of these terms is found to be unenforceable,
                the remaining provisions will continue in full force and effect.
              </Paragraph>

              <Title level={3}>15. Entire Agreement</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                These Terms of Service constitute the entire agreement between
                you and us regarding the use of our services, superseding any
                prior agreements or understandings.
              </Paragraph>

              <Title level={3}>16. Changes to Terms</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                We reserve the right to modify these terms at any time. Changes
                will be effective immediately upon posting. Your continued use
                of our services constitutes acceptance of modified terms.
              </Paragraph>

              <Title level={3}>17. Contact Information</Title>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}
              >
                For questions about these Terms of Service, please contact us:
              </Paragraph>
              <Paragraph
                style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}
              >
                <strong>Email:</strong> legal@yourcompany.com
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
                These Terms of Service are effective as of January 15, 2024. By
                using our services, you acknowledge that you have read,
                understood, and agree to be bound by these terms.
              </Paragraph>
            </div>
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default Terms;
