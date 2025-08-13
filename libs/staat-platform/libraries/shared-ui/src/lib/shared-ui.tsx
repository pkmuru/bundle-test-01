import styles from './shared-ui.module.less';
import React from 'react';

export interface BadgeProps {
  text: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
}

export function Badge({ text, variant = 'info' }: BadgeProps) {
  return (
    <span className={`${styles['badge']} ${styles[variant]}`}>
      {text}
    </span>
  );
}

export interface AlertProps {
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  onClose?: () => void;
}

export function Alert({ message, type = 'info', onClose }: AlertProps) {
  return (
    <div className={`${styles['alert']} ${styles[type]}`}>
      <span className={styles['alert-message']}>{message}</span>
      {onClose && (
        <button className={styles['alert-close']} onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}

export interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
}

export function Loader({ size = 'medium', text }: LoaderProps) {
  return (
    <div className={styles['loader-container']}>
      <div className={`${styles['loader']} ${styles[size]}`}></div>
      {text && <span className={styles['loader-text']}>{text}</span>}
    </div>
  );
}

export function SharedUi() {
  return (
    <div className={styles['container']}>
      <h3>Shared UI Components</h3>
      <div className={styles['demo-section']}>
        <Badge text="New" variant="success" />
        <Badge text="Beta" variant="warning" />
        <Alert message="This is an info message" type="info" />
        <Loader size="small" text="Loading..." />
      </div>
    </div>
  );
}

export default SharedUi;
