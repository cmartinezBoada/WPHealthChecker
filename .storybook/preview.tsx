import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
// Styles Tailwind de l'application : sans cet import, les composants s'affichent sans style
import '../src/index.css'

const preview = definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'error' : une violation d'accessibilité fait échouer le test de la story
      test: 'error',
    },
  },
})

export default preview
