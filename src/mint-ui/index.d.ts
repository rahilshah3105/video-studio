import type { ComponentType } from 'react';

interface MintApp {
  name: string;
  url: string;
  tag: string;
  description: string;
}

interface SuiteHubProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  exclude?: string[];
  tools?: MintApp[];
  columns?: number;
}

export const SuiteHub: ComponentType<SuiteHubProps>;
