import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@/i18n/config';
import Community from './Community';

const openSource = () => within(screen.getByRole('region', { name: /Open Source/i }));

describe('<Community />', () => {
  it('lists the open source projects in order', () => {
    render(<Community />);

    const headings = openSource()
      .getAllByRole('heading', { level: 4 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual(['oas2mcp', 'mire', 'FerrisKey']);
  });

  it('points each project at its repository', () => {
    render(<Community />);

    const repositories = openSource()
      .getAllByRole('link', { name: /GitHub/ })
      .map((link) => link.getAttribute('href'));

    expect(repositories).toEqual([
      'https://github.com/therealm-tech/oas2mcp',
      'https://github.com/therealm-tech/mire',
      'https://github.com/ferriskey/ferriskey'
    ]);
  });

  it('sponsors SunnyTech and nothing else', () => {
    render(<Community />);

    expect(screen.getByRole('heading', { name: 'SunnyTech' })).toBeInTheDocument();
    expect(screen.queryByText(/MedTech/i)).not.toBeInTheDocument();
  });

  it('shows every project under its own logo', () => {
    render(<Community />);

    const region = screen.getByRole('region', { name: /Open Source/i });

    expect([...region.querySelectorAll('img')].map((logo) => logo.getAttribute('src'))).toEqual([
      '/images/oas2mcp-logo.svg',
      '/images/ferriskey-logo.svg'
    ]);

    // mire's mark is one colour, so it is painted through a mask rather than
    // loaded as an image — that is what lets it follow the theme.
    expect(region.querySelector('.logo-mask')).toHaveStyle({
      '--logo-src': 'url("/images/mire-mark.svg")'
    });
  });

  it('points the good-company section at the sites it names', () => {
    render(<Community />);

    const friends = within(screen.getByRole('region', { name: /Good Company/i }));

    expect(friends.getByRole('heading', { name: /Nudibranches/ })).toBeInTheDocument();
    expect(friends.getByRole('link')).toHaveAttribute('href', 'https://www.nudibranches.tech/');
  });

  it('opens every outbound link safely', () => {
    render(<Community />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    }
  });
});
