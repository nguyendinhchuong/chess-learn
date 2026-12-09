import type { OpeningStudy } from './openingStudyTypes';

export const OPENING_EXPANSION_LOADERS: Record<string, () => Promise<{ default: OpeningStudy }>> = {
  'italian-hungarian': () => import('./openingExpansions/italian-hungarian'),
  'ruy-lopez-schliemann': () => import('./openingExpansions/ruy-lopez-schliemann'),
  'scotch-four-knights': () => import('./openingExpansions/scotch-four-knights'),
  'kings-gambit-bishop': () => import('./openingExpansions/kings-gambit-bishop'),
  'philidor-rellstab': () => import('./openingExpansions/philidor-rellstab'),
  'sicilian-moscow': () => import('./openingExpansions/sicilian-moscow'),
  'french-fort-knox': () => import('./openingExpansions/french-fort-knox'),
  'caro-kann-tartakower': () => import('./openingExpansions/caro-kann-tartakower'),
  'scandinavian-qd8': () => import('./openingExpansions/scandinavian-qd8'),
  'pirc-sveshnikov': () => import('./openingExpansions/pirc-sveshnikov'),
  'london-pterodactyl': () => import('./openingExpansions/london-pterodactyl'),
  'qgd-lasker': () => import('./openingExpansions/qgd-lasker'),
  'qga-mannheim': () => import('./openingExpansions/qga-mannheim'),
  'slav-schlechter': () => import('./openingExpansions/slav-schlechter'),
  'kings-indian-averbakh': () => import('./openingExpansions/kings-indian-averbakh'),
  'nimzo-indian-leningrad': () => import('./openingExpansions/nimzo-indian-leningrad'),
  'neo-grunfeld': () => import('./openingExpansions/neo-grunfeld'),
  'dutch-carlsbad': () => import('./openingExpansions/dutch-carlsbad'),
  'english-hedgehog': () => import('./openingExpansions/english-hedgehog'),
};
