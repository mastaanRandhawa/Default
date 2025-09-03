import React from "react";
import { Card, Button, Space, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

interface Action {
  text: string;
  href?: string;
  onClick?: () => void;
  type?: "primary" | "default" | "dashed" | "link" | "text";
}

interface DEFAULT_CARDProps {
  title: string;
  description?: string;
  image?: string;
  actions?: Action[];
  hoverable?: boolean;
  bordered?: boolean;
  size?: "default" | "small";
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const DEFAULT_CARD: React.FC<DEFAULT_CARDProps> = ({
  title,
  description,
  image,
  actions,
  hoverable = true,
  bordered = true,
  size = "default",
  style,
  children,
}) => {
  const handleAction = (action: Action) => {
    if (action.onClick) {
      action.onClick();
    }
  };

  const cardActions = actions?.map((action, index) => (
    <Button
      key={index}
      type={action.type || "default"}
      href={action.href}
      onClick={() => handleAction(action)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
      }}
    >
      {action.text}
      {action.href && <ArrowRightOutlined />}
    </Button>
  ));

  return (
    <Card
      hoverable={hoverable}
      bordered={bordered}
      size={size}
      cover={
        image ? (
          <img
            alt={title}
            src={image}
            style={{ height: 200, objectFit: "cover" }}
          />
        ) : undefined
      }
      actions={cardActions}
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
      bodyStyle={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ flex: 1 }}>
        <Title level={4} style={{ marginBottom: 8 }}>
          {title}
        </Title>

        {description && (
          <Paragraph
            type="secondary"
            style={{
              marginBottom: 16,
              lineHeight: 1.6,
            }}
          >
            {description}
          </Paragraph>
        )}

        {children}
      </div>

      {actions && actions.length > 0 && (
        <div style={{ marginTop: "auto", paddingTop: 16 }}>
          <Space wrap>{cardActions}</Space>
        </div>
      )}
    </Card>
  );
};

export default DEFAULT_CARD;
