// Variant lab da página inicial (só em desenvolvimento).
//
// 1. "Página" escolhe a página inteira. Cada página tem as suas próprias variantes, e a barra
//    só mostra as que valem para a página escolhida.
// 2. Cada controle tem o nome da SEÇÃO que ele muda.
// 3. "Mostrar seções" contorna cada seção na página com o nome dela e, quando um controle
//    a muda, o nome do controle (ex.: "Para quem  ←  Para quem · imagem").
//
// Tudo fica na URL (ex.: /?page=cosmos&tour=on). Em produção, os parâmetros são ignorados,
// vale o padrão de cada controle, e a barra não existe.
// Rótulos da barra são texto de desenvolvedor.

import { useEffect, useState } from 'react'
import { DevToolbar, useLabParams, type LabControl, type LabValues } from './DevToolbar'

export const LAB_ENABLED = import.meta.env.DEV

type Page = 'cosmos' | 'story' | 'classic'
type PagedControl = LabControl & { pages: Page[]; sections: string[] }

/** id da seção (ou "hero") → controles que a mudam; usado pelo "Mostrar seções". */
const PAGE: PagedControl = {
  key: 'page',
  label: 'Página',
  pages: ['cosmos', 'story', 'classic'],
  sections: [],
  options: [
    { value: 'cosmos', label: 'Cosmos (Gamma + espaço)' },
    { value: 'story', label: 'História com rolagem' },
    { value: 'classic', label: 'Seções (anterior)' },
  ],
}

export const HOME_CONTROLS: PagedControl[] = [
  PAGE,
  // ---------- Cosmos
  {
    key: 'recursos',
    label: 'Recursos',
    pages: ['cosmos'],
    sections: ['recursos'],
    options: [
      { value: 'rows', label: 'Linhas animadas (Gamma)' },
      { value: 'videos', label: 'Abas com gravações' },
    ],
  },
  {
    key: 'tour',
    label: 'Na prática (passeio)',
    pages: ['cosmos'],
    sections: ['na-pratica'],
    default: 'off',
    options: [
      { value: 'off', label: 'Escondida' },
      { value: 'on', label: 'Depois de Para quem' },
    ],
  },
  {
    key: 'modos',
    label: 'Para quem',
    pages: ['cosmos'],
    sections: ['para-quem'],
    options: [
      { value: 'modes', label: 'Dois modos (Gamma)' },
      { value: 'audiences', label: 'Públicos (anterior)' },
    ],
  },
  {
    key: 'horizonte',
    label: 'Exemplos · céu',
    pages: ['cosmos'],
    sections: ['exemplos'],
    cycle: true,
    options: [
      { value: 'abaixo', label: 'A · planeta abaixo dos cartões' },
      { value: 'brilho', label: 'B · só brilho' },
      { value: 'arco', label: 'C · arco sob o título' },
      { value: 'atual', label: 'Atual (bacia)' },
    ],
  },
  {
    key: 'cards',
    label: 'Para quem · imagem (anterior)',
    pages: ['cosmos'],
    sections: ['para-quem'],
    default: 'scenes',
    options: [
      { value: 'scenes', label: 'Cenas ilustradas' },
      { value: 'covers', label: 'Capas dos slides' },
    ],
  },
  // ---------- Seções (anterior)
  {
    key: 'hero',
    label: 'Topo (hero)',
    pages: ['classic'],
    sections: ['hero'],
    cycle: true,
    options: [
      { value: 'a', label: 'A' },
      { value: 'b', label: 'B palavra' },
      { value: 'c', label: 'C logo' },
      { value: 'd', label: 'D esteira' },
      { value: 'e', label: 'E janela 3D' },
      { value: 'f', label: 'F palco' },
      { value: 'g', label: 'G cenas' },
    ],
  },
  {
    key: 'features',
    label: 'Para quem assiste',
    pages: ['classic'],
    sections: ['para-quem-assiste'],
    options: [
      { value: 'a', label: 'Histórias' },
      { value: 'b', label: 'Leque' },
      { value: 'c', label: 'Carrossel' },
    ],
  },
  {
    key: 'audiences',
    label: 'Públicos (cartas)',
    pages: ['classic'],
    sections: ['para-quem'],
    default: 'b',
    options: [
      { value: 'a', label: 'Sem seção' },
      { value: 'b', label: 'Cartas empilhadas' },
    ],
  },
]

const DEFAULTS: LabValues = Object.fromEntries(HOME_CONTROLS.map((c) => [c.key, c.default ?? c.options[0].value]))

/** Valores das variantes: da URL em desenvolvimento, os padrões em produção. */
export function useHomeVariants(): LabValues {
  const [values] = useLabParams(HOME_CONTROLS)
  return LAB_ENABLED ? values : DEFAULTS
}

const NAMES: Record<string, string> = {
  hero: 'Topo (hero)',
  recursos: 'Recursos',
  'na-pratica': 'Na prática',
  'para-quem': 'Para quem',
  exemplos: 'Exemplos',
  faq: 'Perguntas frequentes',
  contato: 'Quero testar (formulário)',
  equipe: 'Equipe',
  historia: 'História com rolagem',
  'para-quem-assiste': 'Para quem assiste',
}

/** Contorna as seções da página com o nome delas e o controle que as muda. */
function useSectionOutlines(on: boolean, page: Page, deps: unknown) {
  useEffect(() => {
    const root = document.documentElement
    root.toggleAttribute('data-lab-sections', on)
    const marked: Element[] = []
    if (on) {
      document.querySelectorAll('main section').forEach((s, i) => {
        if (s.parentElement?.closest('main section')) return
        const id = s.id || (i === 0 ? 'hero' : '')
        const heading = s.querySelector('h1, h2')?.textContent?.trim().slice(0, 48) ?? ''
        const name = NAMES[id] ?? (heading || id || 'seção')
        const ctl = HOME_CONTROLS.filter((c) => c.key !== 'page' && c.pages.includes(page) && c.sections.includes(id)).map((c) => c.label as string)
        s.setAttribute('data-lab-section', ctl.length ? `${name}  ←  ${ctl.join(', ')}` : name)
        if (ctl.length) s.setAttribute('data-lab-controlled', '')
        marked.push(s)
      })
    }
    return () => {
      marked.forEach((s) => {
        s.removeAttribute('data-lab-section')
        s.removeAttribute('data-lab-controlled')
      })
    }
  }, [on, page, deps])
}

export function HomeLabToolbar() {
  const [values, set] = useLabParams(HOME_CONTROLS)
  const [outlines, setOutlines] = useState(false)
  const page = (values.page as Page) ?? 'cosmos'
  useSectionOutlines(LAB_ENABLED && outlines, page, JSON.stringify(values))
  if (!LAB_ENABLED) return null
  const visible = HOME_CONTROLS.filter((c) => c.pages.includes(page))
  return (
    <DevToolbar
      controls={visible}
      values={values}
      onChange={set}
      note={visible.length === 1 ? 'sem variantes nesta página' : undefined}
      actions={[{ key: 'outline', label: outlines ? 'Esconder seções' : 'Mostrar seções', onClick: () => setOutlines((o) => !o) }]}
    />
  )
}
