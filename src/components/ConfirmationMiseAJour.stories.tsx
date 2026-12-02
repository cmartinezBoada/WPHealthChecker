import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import ConfirmationMiseAJour from './ConfirmationMiseAJour'

// Les dates de sauvegarde sont calculées par rapport à maintenant,
// pour que « il y a 2 jours » reste vrai quel que soit le jour d'ouverture de Storybook
function ilYA(jours: number): string {
  return new Date(Date.now() - jours * 24 * 60 * 60 * 1000).toISOString()
}

const meta = {
  title: 'Components/ConfirmationMiseAJour',
  component: ConfirmationMiseAJour,
  tags: ['autodocs'],
  parameters: {
    // Le composant ouvre un <dialog> modal dès son affichage : dans la page Docs,
    // chaque story est isolée dans son iframe pour que les modales ne se superposent pas
    docs: { story: { inline: false, iframeHeight: 420 } },
  },
  args: {
    titre: 'Mettre à jour « Akismet Anti-spam » ?',
    versionActuelle: '5.3.1',
    nouvelleVersion: '5.3.3',
    sauvegarde: { etat: 'charge', sauvegarde: { state: 'found', created_at: ilYA(2) } },
    onConfirmer: fn(),
    onAnnuler: fn(),
  },
} satisfies Meta<typeof ConfirmationMiseAJour>

export default meta
type Story = StoryObj<typeof meta>

// Sauvegarde de moins de 7 jours : pas d'alerte
export const RecentBackup: Story = {}

// Plus de 7 jours : la ligne de sauvegarde passe en rouge
export const OldBackup: Story = {
  args: {
    sauvegarde: { etat: 'charge', sauvegarde: { state: 'found', created_at: ilYA(45) } },
  },
}

export const NoBackup: Story = {
  args: { sauvegarde: { etat: 'charge', sauvegarde: { state: 'none' } } },
}

// Duplicator absent : on ne sait pas, donc pas d'alerte rouge
export const DuplicatorNotDetected: Story = {
  args: { sauvegarde: { etat: 'charge', sauvegarde: { state: 'unknown' } } },
}

export const LoadingBackup: Story = {
  args: { sauvegarde: { etat: 'chargement' } },
}

export const BackupError: Story = {
  args: { sauvegarde: { etat: 'erreur' } },
}

// Mise à jour mineure de WordPress : précision discrète
export const WordPressMinor: Story = {
  args: {
    titre: 'Mettre à jour WordPress ?',
    versionActuelle: '6.8.0',
    nouvelleVersion: '6.8.1',
    precision: {
      texte: 'Mise à jour mineure : corrections et sécurité, sans nouvelle fonctionnalité.',
      important: false,
    },
    libelleConfirmer: 'Mettre à jour WordPress',
  },
}

// Mise à jour majeure de WordPress : précision mise en avant
export const WordPressMajor: Story = {
  args: {
    titre: 'Mettre à jour WordPress ?',
    versionActuelle: '6.7.1',
    nouvelleVersion: '6.8',
    precision: {
      texte:
        'Mise à jour majeure : nouvelles fonctionnalités. Vérifiez la compatibilité des plugins et du thème.',
      important: true,
    },
    libelleConfirmer: 'Mettre à jour WordPress',
  },
}
