import React from 'react';
import {
  Card,
  CardHeader,
  CardPreview,
  Text,
  makeStyles,
} from '@fluentui/react-components';

const useStyles = makeStyles({
  card: {
    margin: 'auto',
    width: '100%',
    maxWidth: '720px',
  },
});

export interface FluentV9CardProps {
  title?: string;
  children: React.ReactNode;
  preview?: React.ReactNode;
  className?: string;
}

export function FluentV9Card({ 
  title, 
  children, 
  preview,
  className
}: FluentV9CardProps) {
  const styles = useStyles();
  
  return (
    <Card className={`${styles.card} ${className || ''}`}>
      {title && (
        <CardHeader header={<Text weight="semibold">{title}</Text>} />
      )}
      {preview && <CardPreview>{preview}</CardPreview>}
      {children}
    </Card>
  );
}

export default FluentV9Card;