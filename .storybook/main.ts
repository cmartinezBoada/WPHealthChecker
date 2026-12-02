import { defineMain } from '@storybook/react-vite/node'

export default defineMain({
  // Stories placées à côté de leur composant : src/components/StatusCard.stories.tsx
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  // Réutilise vite.config.ts (React, Tailwind) pour construire Storybook
  framework: '@storybook/react-vite',
})
