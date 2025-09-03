import React, { useState } from "react";
import { Row, Col, Typography, Input, Select, Tag, Space, Avatar } from "antd";
import {
  SearchOutlined,
  CalendarOutlined,
  UserOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import Layout from "../components/layout/Layout";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import { BRAND_CONFIG, ROUTES } from "../constants";

const { Title, Paragraph } = Typography;
const { Search } = Input;
const { Option } = Select;

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const blogPosts = [
    {
      id: 1,
      title: "The Future of Web Development in 2024",
      excerpt:
        "Explore the latest trends and technologies that are shaping the future of web development, from AI integration to advanced frameworks.",
      author: "John Doe",
      date: "2024-01-15",
      category: "Technology",
      readTime: "5 min read",
      views: 1247,
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop",
      tags: ["Web Development", "AI", "Trends"],
    },
    {
      id: 2,
      title: "Building Scalable React Applications",
      excerpt:
        "Learn best practices for building large-scale React applications that can handle millions of users and complex business logic.",
      author: "Jane Smith",
      date: "2024-01-12",
      category: "Development",
      readTime: "8 min read",
      views: 892,
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      tags: ["React", "Scalability", "Best Practices"],
    },
    {
      id: 3,
      title: "The Rise of Cloud-Native Applications",
      excerpt:
        "Discover how cloud-native architecture is revolutionizing application development and deployment strategies.",
      author: "Mike Johnson",
      date: "2024-01-10",
      category: "Cloud",
      readTime: "6 min read",
      views: 654,
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop",
      tags: ["Cloud", "Architecture", "DevOps"],
    },
    {
      id: 4,
      title: "UI/UX Design Principles for 2024",
      excerpt:
        "Master the essential design principles that will help you create intuitive and engaging user experiences.",
      author: "Sarah Wilson",
      date: "2024-01-08",
      category: "Design",
      readTime: "7 min read",
      views: 543,
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      tags: ["UI/UX", "Design", "User Experience"],
    },
    {
      id: 5,
      title: "Optimizing Performance in Modern Web Apps",
      excerpt:
        "Learn advanced techniques for optimizing performance and ensuring your web applications load quickly and run smoothly.",
      author: "Alex Brown",
      date: "2024-01-05",
      category: "Performance",
      readTime: "9 min read",
      views: 432,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      tags: ["Performance", "Optimization", "Web Apps"],
    },
    {
      id: 6,
      title: "Security Best Practices for Developers",
      excerpt:
        "Essential security practices every developer should know to protect applications and user data from threats.",
      author: "Emily Davis",
      date: "2024-01-03",
      category: "Security",
      readTime: "10 min read",
      views: 321,
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop",
      tags: ["Security", "Best Practices", "Development"],
    },
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "Technology", label: "Technology" },
    { value: "Development", label: "Development" },
    { value: "Design", label: "Design" },
    { value: "Cloud", label: "Cloud" },
    { value: "Performance", label: "Performance" },
    { value: "Security", label: "Security" },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Layout>
      <Section
        title="Our Blog"
        subtitle="Insights, tutorials, and industry updates from our team"
        centered
      >
        <Row gutter={[24, 24]} style={{ marginBottom: 48 }}>
          <Col xs={24} md={16}>
            <Search
              placeholder="Search articles..."
              allowClear
              size="large"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: "100%" }}
            />
          </Col>
          <Col xs={24} md={8}>
            <Select
              placeholder="Filter by category"
              style={{ width: "100%" }}
              size="large"
              value={selectedCategory}
              onChange={setSelectedCategory}
            >
              {categories.map((category) => (
                <Option key={category.value} value={category.value}>
                  {category.label}
                </Option>
              ))}
            </Select>
          </Col>
        </Row>

        <Row gutter={[24, 24]}>
          {filteredPosts.map((post) => (
            <Col xs={24} md={12} lg={8} key={post.id}>
              <Card
                title={post.title}
                description={post.excerpt}
                image={post.image}
                hoverable
                style={{ height: "100%" }}
                actions={[{ text: "Read More", href: `/blog/${post.id}` }]}
              >
                <Space
                  direction="vertical"
                  size="small"
                  style={{ width: "100%" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 8,
                    }}
                  >
                    <Avatar
                      size="small"
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`}
                    />
                    <span style={{ fontSize: 14, color: "#666" }}>
                      {post.author}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: 12,
                        color: "#666",
                      }}
                    >
                      <CalendarOutlined />
                      {formatDate(post.date)}
                    </span>
                    <span style={{ fontSize: 12, color: "#666" }}>
                      {post.readTime}
                    </span>
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: 12,
                        color: "#666",
                      }}
                    >
                      <EyeOutlined />
                      {post.views}
                    </span>
                  </div>

                  <div>
                    <Tag color="blue" style={{ marginBottom: 4 }}>
                      {post.category}
                    </Tag>
                    {post.tags.map((tag, index) => (
                      <Tag key={index} style={{ marginBottom: 4 }}>
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>

        {filteredPosts.length === 0 && (
          <Row justify="center">
            <Col xs={24} md={16} lg={12} style={{ textAlign: "center" }}>
              <Title level={4}>No articles found</Title>
              <Paragraph>
                Try adjusting your search terms or category filter to find what
                you're looking for.
              </Paragraph>
            </Col>
          </Row>
        )}
      </Section>

      <Section
        title="Subscribe to Our Newsletter"
        subtitle="Get the latest articles and insights delivered to your inbox"
        background="light"
        centered
      >
        <Row justify="center">
          <Col xs={24} md={16} lg={12} style={{ textAlign: "center" }}>
            <Paragraph style={{ fontSize: 16, marginBottom: 24 }}>
              Stay updated with our latest insights, tutorials, and industry
              news. No spam, unsubscribe at any time.
            </Paragraph>
            <Space.Compact style={{ width: "100%", maxWidth: 400 }}>
              <Input
                placeholder="Enter your email address"
                size="large"
                style={{ flex: 1 }}
              />
              <button
                style={{
                  background: "#1890ff",
                  color: "white",
                  border: "none",
                  padding: "0 24px",
                  borderRadius: "0 6px 6px 0",
                  fontSize: 16,
                  cursor: "pointer",
                  height: 40,
                }}
              >
                Subscribe
              </button>
            </Space.Compact>
          </Col>
        </Row>
      </Section>
    </Layout>
  );
};

export default Blog;
