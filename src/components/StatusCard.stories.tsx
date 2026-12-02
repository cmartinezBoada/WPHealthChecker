import type { Meta, StoryObj } from '@storybook/react-vite'
import StatusCard from './StatusCard'

const meta = {
  title: 'Components/StatusCard',
  component: StatusCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-md bg-slate-50 p-4">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    status: { control: 'inline-radio', options: ['ok', 'warning', 'critical'] },
    children: { control: false },
  },
} satisfies Meta<typeof StatusCard>

export default meta
type Story = StoryObj<typeof meta>

export const Ok: Story = {
  args: { name: 'Plugins', value: '12 plugins, tous à jour', status: 'ok' },
}

export const Warning: Story = {
  args: { name: 'WordPress Core', value: 'v6.7.1 → 6.8 · majeure', status: 'warning' },
}

export const Critical: Story = {
  args: { name: 'Sauvegardes', value: 'Aucune sauvegarde', status: 'critical' },
}

// Une liste de détails, chacun avec son propre statut (ex. tests Site Health échoués)
export const WithDetails: Story = {
  args: {
    name: 'Site Health',
    value: '1 problème critique, 2 recommandés',
    status: 'critical',
    details: [
      { label: 'Une version plus récente de PHP est disponible', status: 'critical' },
      { label: 'Vous devriez supprimer les thèmes inactifs', status: 'warning' },
      { label: 'Le cache objet persistant n’est pas activé', status: 'warning' },
    ],
  },
}

// Contenu passé en children, ex. le bouton de mise à jour de la carte WordPress
export const WithAction: Story = {
  args: {
    name: 'WordPress Core',
    value: 'v6.8.0 → 6.8.1 · mineure',
    status: 'warning',
    children: (
      <button
        type="button"
        className="mt-3 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
      >
        Mettre à jour WordPress
      </button>
    ),
  },
}

// Un nom trop long est tronqué au lieu de pousser le badge hors de la carte
export const LongName: Story = {
  args: {
    name: 'WooCommerce Payments – Extension de paiement avec un nom très long',
    value: 'v8.2.1',
    status: 'ok',
  },
}
