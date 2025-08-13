import React from 'react';
import { PrimaryButton, DefaultButton, IButtonProps } from '@fluentui/react/lib/Button';

export interface FluentV8ButtonProps extends IButtonProps {
  variant?: 'primary' | 'default';
}

export function FluentV8Button({ 
  variant = 'default', 
  ...props 
}: FluentV8ButtonProps) {
  if (variant === 'primary') {
    return <PrimaryButton {...props} />;
  }
  return <DefaultButton {...props} />;
}

export default FluentV8Button;