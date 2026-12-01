import { useLang } from '@/i18n'
import { LANDING } from './landing'

/** O conteúdo compartilhado da página inicial (exemplos, FAQ, opções do formulário) no idioma atual. */
export const useLanding = () => LANDING[useLang().locale]
