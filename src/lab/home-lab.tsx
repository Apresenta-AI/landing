// Variant lab da página inicial (só em desenvolvimento). Três seções têm variantes
// vindas do quadro de ideias (.context/landing-redesign/bdox): hero, recursos e
// públicos. A é sempre a versão de hoje. Cada combinação é um link:
//   /?hero=b&features=c&audiences=b
// Em produção, os parâmetros são ignorados e a barra não existe.
// Rótulos da barra são texto de desenvolvedor, de propósito sem tradução.

import { DevToolbar, useLabParams, type LabControl, type LabValues } from './DevToolbar'

export const LAB_ENABLED = import.meta.env.DEV

export const HOME_CONTROLS: LabControl[] = [
  {
    key: 'page',
    label: 'Página',
    options: [
      { value: 'cosmos', label: 'Cosmos (estilo Gamma, tema espaço)' },
      { value: 'story', label: 'História com rolagem' },
      { value: 'classic', label: 'Seções (anterior)' },
    ],
  },
  {
    key: 'historia',
    label: 'História (cosmos)',
    default: 'cards',
    options: [
      { value: 'both', label: 'Passeio + cenas nos cartões' },
      { value: 'tour', label: 'Só o passeio por clique' },
      { value: 'cards', label: 'Só cenas nos cartões' },
      { value: 'none', label: 'Sem a história' },
    ],
  },
  {
    key: 'hero',
    label: 'Hero',
    cycle: true,
    options: [
      { value: 'a', label: 'A · atual' },
      { value: 'b', label: 'B · palavra girando (#29 + #43)' },
      { value: 'c', label: 'C · logo + chips + código (#64 + #62)' },
      { value: 'd', label: 'D · slides passando pelo logo (#64)' },
      { value: 'e', label: 'E · janela 3D + avisos (ADT Studio)' },
      { value: 'f', label: 'F · palco com a plateia em arco' },
      { value: 'g', label: 'G · cenas ilustradas interativas' },
    ],
  },
  {
    key: 'features',
    label: 'Recursos',
    options: [
      { value: 'a', label: 'A · histórias — escolhida' },
      { value: 'b', label: 'B · cartas em leque (#21)' },
      { value: 'c', label: 'C · carrossel jogável (#10)' },
    ],
  },
  {
    key: 'audiences',
    label: 'Públicos',
    default: 'b',
    options: [
      { value: 'a', label: 'A · sem seção' },
      { value: 'b', label: 'B · cartas empilhadas (#102) — escolhida' },
    ],
  },
]

const DEFAULTS: LabValues = Object.fromEntries(HOME_CONTROLS.map((c) => [c.key, c.default ?? c.options[0].value]))

/** Valores das variantes: da URL em desenvolvimento, sempre A em produção. */
export function useHomeVariants(): LabValues {
  const [values] = useLabParams(HOME_CONTROLS)
  return LAB_ENABLED ? values : DEFAULTS
}

export function HomeLabToolbar() {
  const [values, set] = useLabParams(HOME_CONTROLS)
  if (!LAB_ENABLED) return null
  return <DevToolbar controls={HOME_CONTROLS} values={values} onChange={set} />
}
