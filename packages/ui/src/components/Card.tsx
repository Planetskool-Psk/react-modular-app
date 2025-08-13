import React from "react";

interface CardProps extends React.PropsWithChildren {
  className?: string;
  style?: React.CSSProperties;
}

export function Card({ children, className, style }: CardProps) {
  return (
    <div
      className={className}
      style={{
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: 8,
        padding: 16,
        boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
        ...style
      }}
    >
      {children}
    </div>
  );
}
