import { config } from '~/config'

// Jours en ordre pour correspondre à Date.getDay() (0=dimanche, 1=lundi...)
const JOURS_ORDRE = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'] as const
type Jour = typeof JOURS_ORDRE[number]

/**
 * Parse un horaire comme "9h-19h" et renvoie { debut: 9, fin: 19 }
 * Retourne null si fermé
 */
function parseHoraire(horaire: string): { debut: number; fin: number } | null {
  if (horaire === 'fermé' || horaire === 'ferme') return null
  const match = horaire.match(/(\d+)h\s*-\s*(\d+)h/)
  if (!match) return null
  return { debut: parseInt(match[1]), fin: parseInt(match[2]) }
}

export function useHoraires() {
  /**
   * Retourne true si le salon est actuellement ouvert
   */
  const estOuvertMaintenant = computed(() => {
    const now = new Date()
    const jourIndex = now.getDay() // 0=dim, 1=lun...
    const jourNom = JOURS_ORDRE[jourIndex] as Jour
    const heureActuelle = now.getHours() + now.getMinutes() / 60

    const horaire = config.horaires[jourNom]
    const plage = parseHoraire(horaire)
    if (!plage) return false

    return heureActuelle >= plage.debut && heureActuelle < plage.fin
  })

  /**
   * Retourne le nom du jour actuel
   */
  const jourActuel = computed(() => {
    const now = new Date()
    return JOURS_ORDRE[now.getDay()] as Jour
  })

  /**
   * Retourne l'horaire du jour actuel
   */
  const horaireAujourdhui = computed(() => {
    return config.horaires[jourActuel.value]
  })

  /**
   * Liste des jours avec leur statut pour l'affichage
   */
  const listeHoraires = computed(() => {
    return JOURS_ORDRE.slice(1).concat(['dimanche']).map((jour) => {
      const horaire = config.horaires[jour as Jour]
      const estFerme = horaire === 'fermé' || horaire === 'ferme'
      const estAujourdhui = jour === jourActuel.value
      return {
        jour,
        horaire,
        estFerme,
        estAujourdhui,
        label: jour.charAt(0).toUpperCase() + jour.slice(1),
      }
    })
  })

  return {
    estOuvertMaintenant,
    jourActuel,
    horaireAujourdhui,
    listeHoraires,
  }
}
