import styles from './notifications.module.less';
import React, { useState } from 'react';
import { SharedConfig, ConfigProvider, type ConfigData } from '@ubs-smartnextgen/shared-config';
import { SharedContainer, FlexContainer, GridContainer } from '@ubs-smartnextgen/shared-container';
import { Badge, Alert, Loader } from '@ubs-smartnextgen/shared-ui';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

export interface NotificationsProps {
  notifications?: NotificationItem[];
  onMarkAsRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

export function NotificationPanel({ 
  notifications = [], 
  onMarkAsRead, 
  onDismiss 
}: NotificationsProps) {
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <SharedContainer title="Notifications Panel" variant="elevated">
      <div className={styles['notification-header']}>
        <h3>Your Notifications</h3>
        {unreadCount > 0 && <Badge text={`${unreadCount} new`} variant="warning" />}
      </div>
      
      <div className={styles['notification-list']}>
        {notifications.length === 0 ? (
          <Alert message="No notifications yet" type="info" />
        ) : (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className={`${styles['notification-item']} ${!notification.read ? styles['unread'] : ''}`}
            >
              <div className={styles['notification-content']}>
                <Badge text={notification.type} variant={notification.type} />
                <h4>{notification.title}</h4>
                <p>{notification.message}</p>
                <span className={styles['timestamp']}>
                  {notification.timestamp.toLocaleString()}
                </span>
              </div>
              <div className={styles['notification-actions']}>
                {!notification.read && onMarkAsRead && (
                  <button onClick={() => onMarkAsRead(notification.id)}>Mark as read</button>
                )}
                {onDismiss && (
                  <button onClick={() => onDismiss(notification.id)}>Dismiss</button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </SharedContainer>
  );
}

export function Notifications() {
  const [loading, setLoading] = useState(false);
  const [notifications] = useState<NotificationItem[]>([
    {
      id: '1',
      title: 'System Update',
      message: 'New version available - v6.0.0 with source maps!',
      type: 'info',
      timestamp: new Date(),
      read: false
    },
    {
      id: '2',
      title: 'Success',
      message: 'Bundle created with all dependencies included',
      type: 'success',
      timestamp: new Date(),
      read: true
    },
    {
      id: '3',
      title: 'New Feature',
      message: 'Source maps now enabled for better debugging',
      type: 'warning',
      timestamp: new Date(),
      read: false
    }
  ]);
  
  const config: ConfigData = {
    apiUrl: 'https://api.notifications.com',
    environment: 'production',
    version: '3.0.0'  // Updated version
  };
  
  return (
    <div className={styles['container']}>
      <h2>Notification System (Updated)</h2>
      
      <ConfigProvider config={config}>
        <GridContainer columns={2}>
          <div>
            <h3>Configuration</h3>
            <SharedConfig config={config} />
          </div>
          
          <div>
            <h3>Status</h3>
            <FlexContainer direction="column" gap="0.5rem">
              <Alert message="Notification service is running" type="success" />
              {loading && <Loader size="small" text="Fetching notifications..." />}
            </FlexContainer>
          </div>
        </GridContainer>
        
        <NotificationPanel 
          notifications={notifications}
          onMarkAsRead={(id) => console.log('Mark as read:', id)}
          onDismiss={(id) => console.log('Dismiss:', id)}
        />
      </ConfigProvider>
    </div>
  );
}

export default Notifications;
