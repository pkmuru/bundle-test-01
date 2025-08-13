import styles from './shared-container.module.less';
import React from 'react';

export interface SharedContainerProps {
  title?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'bordered' | 'elevated';
}

export function SharedContainer({ 
  title = 'Container', 
  children, 
  variant = 'default' 
}: SharedContainerProps) {
  return (
    <div className={`${styles['container']} ${styles[variant]}`}>
      {title && <h3 className={styles['title']}>{title}</h3>}
      <div className={styles['content']}>
        {children}
      </div>
    </div>
  );
}

export function FlexContainer({ 
  children, 
  direction = 'row',
  gap = '1rem' 
}: { 
  children: React.ReactNode; 
  direction?: 'row' | 'column';
  gap?: string;
}) {
  return (
    <div 
      className={styles['flex-container']}
      style={{ flexDirection: direction, gap }}
    >
      {children}
    </div>
  );
}

export function GridContainer({ 
  children, 
  columns = 2 
}: { 
  children: React.ReactNode; 
  columns?: number;
}) {
  return (
    <div 
      className={styles['grid-container']}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {children}
    </div>
  );
}

export default SharedContainer;
