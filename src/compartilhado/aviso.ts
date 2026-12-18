import { ref } from 'vue'

// #region Aviso com ação (ex.: desfazer)

/** Aviso que aparece no rodapé */
export interface Aviso {
    id: number
    texto: string
    acao?: { rotulo: string; executar: () => void }
}

export const avisoAtual = ref<Aviso | null>(null)
let temporizador: ReturnType<typeof setTimeout> | undefined
let proximoId = 0

// Mostra um aviso por alguns segundos
export function mostrarAviso(texto: string, acao?: Aviso['acao'], duracao = 5000): void {
    clearTimeout(temporizador)
    avisoAtual.value = { id: proximoId++, texto, acao }
    temporizador = setTimeout(fecharAviso, duracao)
}

// Some com o aviso
export function fecharAviso(): void {
    clearTimeout(temporizador)
    avisoAtual.value = null
}

// #endregion
