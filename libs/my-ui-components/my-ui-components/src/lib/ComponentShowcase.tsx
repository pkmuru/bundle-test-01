import React from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { FluentV8Button } from './FluentV8Button';
import { FluentV9Button } from './FluentV9Button';
import { FluentV9Card } from './FluentV9Card';
import styles from './ComponentShowcase.module.less';

export function ComponentShowcase() {
  return (
    <div className={styles.showcase}>
      <h1>Component Library Showcase</h1>
      
      <section className={styles.section}>
        <h2>Custom Components</h2>
        
        <Card title="Custom Buttons">
          <div className={styles.buttonGroup}>
            <Button variant="primary" onClick={() => alert('Primary clicked!')}>
              Primary Button
            </Button>
            <Button variant="secondary" onClick={() => alert('Secondary clicked!')}>
              Secondary Button
            </Button>
            <Button variant="danger" onClick={() => alert('Danger clicked!')}>
              Danger Button
            </Button>
          </div>
          
          <h3>Sizes</h3>
          <div className={styles.buttonGroup}>
            <Button size="small">Small</Button>
            <Button size="medium">Medium</Button>
            <Button size="large">Large</Button>
          </div>
          
          <h3>States</h3>
          <div className={styles.buttonGroup}>
            <Button>Normal</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Card>
      </section>

      <section className={styles.section}>
        <h2>Fluent UI v8 Components</h2>
        
        <Card title="Fluent v8 Buttons">
          <div className={styles.buttonGroup}>
            <FluentV8Button 
              variant="primary" 
              text="Primary Button"
              onClick={() => alert('Fluent v8 Primary!')}
            />
            <FluentV8Button 
              variant="default" 
              text="Default Button"
              onClick={() => alert('Fluent v8 Default!')}
            />
            <FluentV8Button 
              variant="primary" 
              text="Disabled Primary"
              disabled
            />
          </div>
        </Card>
      </section>

      <section className={styles.section}>
        <h2>Fluent UI v9 Components</h2>
        
        <FluentV9Card title="Fluent v9 Buttons">
          <div className={styles.buttonGroup}>
            <FluentV9Button 
              variant="primary"
              onClick={() => alert('Fluent v9 Primary!')}
            >
              Primary Button
            </FluentV9Button>
            <FluentV9Button 
              variant="secondary"
              onClick={() => alert('Fluent v9 Secondary!')}
            >
              Secondary Button
            </FluentV9Button>
            <FluentV9Button 
              variant="subtle"
              onClick={() => alert('Fluent v9 Subtle!')}
            >
              Subtle Button
            </FluentV9Button>
          </div>
          
          <h3>Sizes</h3>
          <div className={styles.buttonGroup}>
            <FluentV9Button size="small">Small</FluentV9Button>
            <FluentV9Button size="medium">Medium</FluentV9Button>
            <FluentV9Button size="large">Large</FluentV9Button>
          </div>
          
          <h3>States</h3>
          <div className={styles.buttonGroup}>
            <FluentV9Button>Normal</FluentV9Button>
            <FluentV9Button disabled>Disabled</FluentV9Button>
          </div>
        </FluentV9Card>
      </section>

      <section className={styles.section}>
        <h2>Card Components</h2>
        
        <div className={styles.cardGrid}>
          <Card title="Custom Card">
            <p>This is a custom card component with a title and content.</p>
            <p>It can contain any React content.</p>
          </Card>
          
          <Card 
            title="Card with Footer"
            footer={
              <div style={{ display: 'flex', gap: '10px' }}>
                <Button size="small">Action 1</Button>
                <Button size="small" variant="secondary">Action 2</Button>
              </div>
            }
          >
            <p>This card has a footer with action buttons.</p>
          </Card>
          
          <FluentV9Card title="Fluent v9 Card">
            <p>This is a Fluent UI v9 card component.</p>
            <p>It follows the Fluent Design System.</p>
          </FluentV9Card>
        </div>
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