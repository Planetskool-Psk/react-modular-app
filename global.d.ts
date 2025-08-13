// Global types fix for React 18 compatibility
import * as React from 'react';

declare global {
  namespace JSX {
    interface Element extends React.ReactElement<any, any> { }
  }
}

// Fix ReactNode type compatibility
declare module 'react' {
  type ReactNode = 
    | React.ReactElement
    | string
    | number
    | React.ReactFragment
    | React.ReactPortal
    | boolean
    | null
    | undefined;
}

export {};
