import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import logo from '../assets/logo.svg'
import Header from './Header'

const meta = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    appName: 'WP Health Checker',
    projectName: 'mon-site-client.fr',
    logoSrc: logo,
    logoAlt: 'WP Health Checker',
    // Mock : aucune requête vers le serveur
    onDeconnexion: fn(async () => {}),
  },
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

// Un nom de projet long est tronqué, le bouton reste visible
export const LongProjectName: Story = {
  args: {
    projectName: 'boutique-en-ligne-de-vetements-et-accessoires-pour-enfants.example.com',
  },
}

// Déconnexion en cours : la promesse ne se résout jamais, le bouton reste désactivé
export const LoggingOut: Story = {
  args: {
    onDeconnexion: fn(() => new Promise<void>(() => {})),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Se déconnecter' }))
    await expect(args.onDeconnexion).toHaveBeenCalled()
    await expect(canvas.getByRole('button', { name: 'Déconnexion…' })).toBeDisabled()
  },
}
