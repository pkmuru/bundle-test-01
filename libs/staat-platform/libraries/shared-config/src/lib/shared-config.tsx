import styles from './shared-config.module.less';
import React from 'react';

export interface ConfigData {
  apiUrl: string;
  environment: string;
  version: string;
}

export interface SharedConfigProps {
  config?: ConfigData;
}

export function SharedConfig({ config = { apiUrl: 'https://api.example.com', environment: 'development', version: '1.0.0' } }: SharedConfigProps) {
  return (
    <div className={styles['container']}>
      <h3>Configuration Settings</h3>
      <div className={styles['config-item']}>
        <strong>API URL:</strong> {config.apiUrl}
      </div>
      <div className={styles['config-item']}>
        <strong>Environment:</strong> {config.environment}
      </div>
      <div className={styles['config-item']}>
        <strong>Version:</strong> {config.version}
      </div>
    </div>
  );
}

export function ConfigProvider({ children, config }: { children: React.ReactNode; config: ConfigData }) {
  return (
    <div className={styles['config-provider']}>
      <div className={styles['config-header']}>Config Provider Active</div>
      {children}
    </div>
  );
}

export default SharedConfig;
