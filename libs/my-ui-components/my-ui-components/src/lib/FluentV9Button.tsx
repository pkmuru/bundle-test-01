import React from 'react';
import { Button } from '@fluentui/react-components';

export interface FluentV9ButtonProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'subtle';
  onClick?: () => void;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export function FluentV9Button({ 
  children,
  variant = 'secondary',
  onClick,
  disabled,
  size = 'medium'
}: FluentV9ButtonProps) {
  const appearance = variant === 'primary' ? 'primary' : 
                     variant === 'subtle' ? 'subtle' : 'secondary';
  
  return (
    <Button 
      appearance={appearance}
      onClick={onClick}
      disabled={disabled}
      size={size}
    >
      {children}
    </Button>
  );
}

export default FluentV9Button;