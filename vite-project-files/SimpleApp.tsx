// Simple test app to isolate React version issues
import React from 'react';
import { Button, Card } from '@my-app-store/ui-components';
import './App.css';

function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="App">
      <h1>Simple Test - @my-app-store/ui-components</h1>
      
      <Card title="Testing Basic Components">
        <p>Count: {count}</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button 
            variant="primary" 
            onClick={() => setCount(count + 1)}
          >
            Increment
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setCount(0)}
          >
            Reset
          </Button>
        </div>
      </Card>

      <div style={{ marginTop: '20px' }}>
        <p>React version: {React.version}</p>
      </div>
    </div>
  );
}

export default App;