import React from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { FluentV9Button } from './FluentV9Button';
import { FluentV9Card } from './FluentV9Card';
import { Notifications } from '@ubs-smartnextgen/notifications';
import styles from './ComponentShowcase.module.less';

export function ComponentShowcase() {
  return (
    <div className={styles.showcase}>
           
     
      <section className={styles.section}>
        <h2>Integrated Notification System</h2>
        
        <Card title="Bundled staat-platform Components">
          <p>This library includes all internal dependencies bundled:</p>
          <ul style={{ textAlign: 'left', marginBottom: '1rem' }}>
            <li><strong>shared-config:</strong> Configuration management</li>
            <li><strong>shared-container:</strong> Layout containers</li>
            <li><strong>shared-ui:</strong> UI components (Badge, Alert, Loader)</li>
            <li><strong>notifications:</strong> Complete notification system</li>
          </ul>
          <div style={{ marginTop: '1.5rem' }}>
            <Notifications />
          </div>
        </Card>
      </section>

      <section className={styles.section}>
        <h2>Mixed Components Example</h2>
        
        <FluentV9Card title="Order Summary">
          <p>Demonstrating mixed component usage:</p>
          <div className={styles.mixedContent}>
            <Card>
              <div className={styles.orderItem}>
                <span>Product 1</span>
                <span>$29.99</span>
              </div>
              <div className={styles.orderItem}>
                <span>Product 2</span>
                <span>$49.99</span>
              </div>
              <hr />
              <div className={styles.orderItem}>
                <strong>Total</strong>
                <strong>$79.98</strong>
              </div>
            </Card>
            <div className={styles.buttonGroup} style={{ marginTop: '20px' }}>
              <Button variant="secondary" onClick={() => alert('Cancelled')}>
                Cancel Order
              </Button>
              <FluentV9Button variant="primary" onClick={() => alert('Confirmed!')}>
                Confirm Order
              </FluentV9Button>
            </div>
          </div>
        </FluentV9Card>
      </section>
    </div>
  );
}

export default ComponentShowcase;