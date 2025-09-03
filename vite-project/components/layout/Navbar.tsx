import React, { useState } from "react";
import { Menu, Button, Typography, Drawer } from "antd";
import { Link, useLocation } from "react-router-dom";
import { MenuOutlined, UserOutlined } from "@ant-design/icons";

const { Title } = Typography;

const DEFAULT_NAVBAR: React.FC = () => {
  const location = useLocation();
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);

  const menuItems = [
    {
      key: "/",
      label: (
        <Link
          to="/"
          style={{
            color: "inherit",
            textDecoration: "none",
            fontWeight: location.pathname === "/" ? "600" : "400",
            fontSize: "14px",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >
          Home
        </Link>
      ),
    },
    {
      key: "/about",
      label: (
        <Link
          to="/about"
          style={{
            color: "inherit",
            textDecoration: "none",
            fontWeight: location.pathname === "/about" ? "600" : "400",
            fontSize: "14px",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >
          About
        </Link>
      ),
    },
    {
      key: "/services",
      label: (
        <Link
          to="/services"
          style={{
            color: "inherit",
            textDecoration: "none",
            fontWeight: location.pathname === "/services" ? "600" : "400",
            fontSize: "14px",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >
          Services
        </Link>
      ),
    },
    {
      key: "/blog",
      label: (
        <Link
          to="/blog"
          style={{
            color: "inherit",
            textDecoration: "none",
            fontWeight: location.pathname === "/blog" ? "600" : "400",
            fontSize: "14px",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >
          Blog
        </Link>
      ),
    },
    {
      key: "/contact",
      label: (
        <Link
          to="/contact"
          style={{
            color: "inherit",
            textDecoration: "none",
            fontWeight: location.pathname === "/contact" ? "600" : "400",
            fontSize: "14px",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >
          Contact
        </Link>
      ),
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 24px",
        height: "100%",
        position: "relative",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Title
          level={3}
          style={{
            margin: 0,
            color: "#101223",
            fontWeight: "300",
            fontSize: "24px",
            letterSpacing: "1px",
            fontFamily: "'Inter', sans-serif",
            textTransform: "uppercase",
          }}
        >
          <Link
            to="/"
            style={{
              color: "inherit",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                color: "#101223",
                fontFamily: "'Inter', sans-serif",
                fontWeight: "300",
                letterSpacing: "2px",
              }}
            >
              YourBrand
            </span>
          </Link>
        </Title>
      </div>

      {/* Desktop Menu */}
      <div className="desktop-menu">
        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{
            border: "none",
            background: "transparent",
            flex: 1,
            display: "flex",
            justifyContent: "center",
            gap: "32px",
            minWidth: "auto",
          }}
        />
      </div>

      {/* Login Button */}
      <div className="desktop-auth">
        <Button
          type="text"
          icon={<UserOutlined />}
          style={{
            color: "#5B5D6B",
            border: "none",
            background: "transparent",
            fontSize: "14px",
            fontWeight: "400",
            padding: "0 16px",
            borderRadius: "0",
            transition: "all 0.3s ease",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            height: "auto",
            lineHeight: "1",
          }}
        >
          <Link
            to="/login"
            style={{
              color: "inherit",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            Login
          </Link>
        </Button>
      </div>

      {/* Mobile Menu Button */}
      <Button
        type="text"
        icon={<MenuOutlined />}
        onClick={() => setMobileMenuVisible(!mobileMenuVisible)}
        className="mobile-menu-button"
        style={{
          border: "none",
          background: "transparent",
          fontSize: "18px",
          color: "#5B5D6B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8px",
          borderRadius: "0",
        }}
      />

      {/* Mobile Menu Drawer */}
      <Drawer
        title={
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <Title
              level={4}
              style={{
                margin: 0,
                color: "#101223",
                fontWeight: "300",
                fontSize: "20px",
                letterSpacing: "1px",
                fontFamily: "'Inter', sans-serif",
                textTransform: "uppercase",
              }}
            >
              YourBrand
            </Title>
          </div>
        }
        placement="right"
        onClose={() => setMobileMenuVisible(false)}
        open={mobileMenuVisible}
        width={280}
        styles={{
          header: {
            borderBottom: "1px solid #F3F4F8",
            padding: "0",
          },
          body: {
            padding: "0",
          },
        }}
      >
        <Menu
          mode="vertical"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{
            border: "none",
            background: "transparent",
            padding: "24px 0",
          }}
          onClick={() => setMobileMenuVisible(false)}
        />
        <div style={{ padding: "24px", borderTop: "1px solid #F3F4F8" }}>
          <Button
            type="text"
            icon={<UserOutlined />}
            style={{
              color: "#5B5D6B",
              border: "none",
              background: "transparent",
              fontSize: "14px",
              fontWeight: "400",
              padding: "0",
              borderRadius: "0",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              height: "auto",
              lineHeight: "1",
              width: "100%",
              textAlign: "left",
            }}
          >
            <Link
              to="/login"
              style={{
                color: "inherit",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              Login
            </Link>
          </Button>
        </div>
      </Drawer>
    </div>
  );
};

export default DEFAULT_NAVBAR;
