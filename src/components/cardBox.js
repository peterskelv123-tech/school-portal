// Card.jsx
import React from "react";
import clsx from "clsx"; // optional, for merging class names safely

export const Card = ({ children, col, className }) => {
  return (
    <div className={col}>
      <div className={clsx("card", className)}>{children}</div>
    </div>
  );
};

// Subcomponents
Card.Header = function CardHeader({ children, className }) {
  return <div className={clsx("card-header", className)}>{children}</div>;
};

Card.Body = function CardBody({ children, className }) {
  return <div className={clsx("card-body", className)}>{children}</div>;
};

