import type { ReactElement } from 'react'

export interface HeroProps {
  /**
   * Gates the intro animation. Pass `true` once any preloader has finished.
   */
  ready?: boolean
}

export default function Hero(props: HeroProps): ReactElement
