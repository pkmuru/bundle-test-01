import { render } from '@testing-library/react';

import MyUiComponentsMyUiComponents from './my-ui-components-my-ui-components';

describe('MyUiComponentsMyUiComponents', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MyUiComponentsMyUiComponents />);
    expect(baseElement).toBeTruthy();
  });
});
