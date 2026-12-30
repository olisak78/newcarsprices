import type { Powertrain } from '../types'

export type PowertrainGroup = 'electric' | 'hybrid' | 'combustion'

const GROUP_OF: Record<Powertrain, PowertrainGroup> = {
  electric: 'electric',
  plug_in_hybrid: 'hybrid',
  hybrid: 'hybrid',
  mild_hybrid: 'hybrid',
  petrol: 'combustion',
  diesel: 'combustion',
}

export const powertrainGroup = (p: Powertrain): PowertrainGroup => GROUP_OF[p]

export const hasPowertrainGroup = (powertrains: readonly Powertrain[], group: PowertrainGroup) =>
  powertrains.some((p) => GROUP_OF[p] === group)
