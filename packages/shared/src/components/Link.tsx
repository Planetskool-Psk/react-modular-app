import React from 'react';
import { Link as RouterLink, LinkProps } from 'react-router-dom';

// Wrapper to fix TypeScript JSX component issues
const Link: React.FC<LinkProps> = (props) => {
  return React.createElement(RouterLink, props);
};

export default Link;
