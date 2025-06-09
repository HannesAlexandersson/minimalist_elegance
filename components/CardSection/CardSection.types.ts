export interface CardData {
  sys: { id: string }
  cardTitle: string
  cardText: string
  nameOfIcon: string
  order: number
}

export type CardSectionProps = {
  className?: string
}
