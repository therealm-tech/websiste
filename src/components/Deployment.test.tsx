import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@/i18n/config';
import Deployment from './Deployment';

describe('<Deployment />', () => {
  it('explains the layout before the projects that apply it', () => {
    render(<Deployment />);

    const headings = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual(['What?', 'How?', 'Where?', 'Two Open Source Projects to Apply It']);
  });

  it('points each tool at its documentation and its repository', () => {
    render(<Deployment />);

    const tools = within(screen.getByRole('region', { name: /Open Source Projects/ }));
    const links = tools.getAllByRole('link').map((link) => link.getAttribute('href'));

    expect(links).toEqual([
      'https://github.com/therealm-tech/layout-spec/blob/main/SPEC.md',
      'https://github.com/therealm-tech/layout-spec',
      'https://trlctl.therealm.tech',
      'https://github.com/therealm-tech/trlctl'
    ]);
  });

  it('opens every outbound link safely', () => {
    render(<Deployment />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    }
  });
});
