import type { CorTarefa, FiltroTarefa, NovaTarefa, StatusTarefa, Tarefa } from './tarefas.tipos'

// #region Constantes

export const CORES: CorTarefa[] = ['rosa', 'lilas', 'pessego', 'menta', 'ceu']
export const EMOJIS = ['🌸', '💖', '📚', '🧁', '🛁', '💪', '🐱', '🎀', '☕', '🌷', '✨', '🧺']
export const LIMITE_TITULO = 80
export const LIMITE_NOTA = 200
const STATUS: StatusTarefa[] = ['afazer', 'pausada', 'concluida']

// #endregion

// #region Datas

// Dia local no formato AAAA-MM-DD
export function diaLocal(data: Date = new Date()): string {
    const mes = String(data.getMonth() + 1).padStart(2, '0')
    const dia = String(data.getDate()).padStart(2, '0')
    return `${data.getFullYear()}-${mes}-${dia}`
}

// #endregion

// #region Criação e mudanças de status

// Gera um id curto e único o bastante para o aparelho
function gerarId(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

// Monta uma tarefa nova a partir do formulário; null se o título for vazio
export function criarTarefa(dados: NovaTarefa, agora: Date = new Date()): Tarefa | null {
    const titulo = dados.titulo.trim().slice(0, LIMITE_TITULO)
    if (!titulo) return null
    return {
        id: gerarId(),
        titulo,
        nota: (dados.nota ?? '').trim().slice(0, LIMITE_NOTA),
        emoji: dados.emoji || EMOJIS[0],
        cor: dados.cor && CORES.includes(dados.cor) ? dados.cor : 'rosa',
        horario: /^\d{2}:\d{2}$/.test(dados.horario ?? '') ? (dados.horario as string) : '',
        status: 'afazer',
        dia: diaLocal(agora),
        criadaEm: agora.getTime(),
        concluidaEm: null,
    }
}

// Troca o status de uma tarefa da lista, sem mutar a original
export function mudarStatus(lista: Tarefa[], id: string, status: StatusTarefa, agora = Date.now()): Tarefa[] {
    return lista.map((t) =>
        t.id === id ? { ...t, status, concluidaEm: status === 'concluida' ? agora : null } : t,
    )
}

// Conclui, ou reabre se já estava concluída
export function alternarConclusao(lista: Tarefa[], id: string): Tarefa[] {
    const alvo = lista.find((t) => t.id === id)
    if (!alvo) return lista
    return mudarStatus(lista, id, alvo.status === 'concluida' ? 'afazer' : 'concluida')
}

// Pausa ou retoma uma tarefa (concluída não pausa)
export function alternarPausa(lista: Tarefa[], id: string): Tarefa[] {
    const alvo = lista.find((t) => t.id === id)
    if (!alvo || alvo.status === 'concluida') return lista
    return mudarStatus(lista, id, alvo.status === 'pausada' ? 'afazer' : 'pausada')
}

// Remove uma tarefa e devolve também a removida e sua posição, para desfazer
export function removerTarefa(lista: Tarefa[], id: string): { lista: Tarefa[]; removida: Tarefa | null; indice: number } {
    const indice = lista.findIndex((t) => t.id === id)
    if (indice < 0) return { lista, removida: null, indice }
    return { lista: lista.filter((t) => t.id !== id), removida: lista[indice], indice }
}

// Devolve uma tarefa removida ao lugar onde estava
export function restaurarTarefa(lista: Tarefa[], tarefa: Tarefa, indice: number): Tarefa[] {
    if (lista.some((t) => t.id === tarefa.id)) return lista
    const nova = [...lista]
    nova.splice(Math.min(Math.max(indice, 0), nova.length), 0, tarefa)
    return nova
}

// #endregion

// #region Lista do dia

// Tarefas de hoje + pendentes de dias anteriores (concluídas antigas somem)
export function tarefasDoDia(lista: Tarefa[], hoje: string = diaLocal()): Tarefa[] {
    return lista.filter((t) => t.dia === hoje || t.status !== 'concluida')
}

// Ordena: pendentes primeiro, por horário e depois por criação
export function ordenarTarefas(lista: Tarefa[]): Tarefa[] {
    const peso: Record<StatusTarefa, number> = { afazer: 0, pausada: 1, concluida: 2 }
    return [...lista].sort((a, b) => {
        if (peso[a.status] !== peso[b.status]) return peso[a.status] - peso[b.status]
        const ha = a.horario || '99:99'
        const hb = b.horario || '99:99'
        if (ha !== hb) return ha < hb ? -1 : 1
        return a.criadaEm - b.criadaEm
    })
}

// Aplica o filtro das abas
export function filtrarTarefas(lista: Tarefa[], filtro: FiltroTarefa): Tarefa[] {
    return filtro === 'todas' ? lista : lista.filter((t) => t.status === filtro)
}

// Conta quantas tarefas há em cada filtro
export function contarPorFiltro(lista: Tarefa[]): Record<FiltroTarefa, number> {
    const contagem: Record<FiltroTarefa, number> = { todas: lista.length, afazer: 0, pausada: 0, concluida: 0 }
    for (const t of lista) contagem[t.status]++
    return contagem
}

// Progresso do dia: concluídas sobre o total
export function progressoDoDia(lista: Tarefa[]): { feitas: number; total: number; percentual: number } {
    const total = lista.length
    const feitas = lista.filter((t) => t.status === 'concluida').length
    return { feitas, total, percentual: total ? Math.round((feitas / total) * 100) : 0 }
}

// #endregion

// #region Persistência

export const CHAVE_ARMAZENAMENTO = 'tarefinhas:v1'

// Confere se um objeto lido do armazenamento parece uma tarefa válida
function ehTarefa(valor: unknown): valor is Tarefa {
    if (!valor || typeof valor !== 'object') return false
    const t = valor as Record<string, unknown>
    return (
        typeof t.id === 'string' &&
        typeof t.titulo === 'string' &&
        typeof t.dia === 'string' &&
        typeof t.criadaEm === 'number' &&
        STATUS.includes(t.status as StatusTarefa)
    )
}

// Lê o JSON salvo, ignorando lixo ou formato antigo
export function lerTarefas(texto: string | null): Tarefa[] {
    if (!texto) return []
    try {
        const dados: unknown = JSON.parse(texto)
        if (!Array.isArray(dados)) return []
        return dados.filter(ehTarefa).map((t) => ({
            ...t,
            nota: typeof t.nota === 'string' ? t.nota : '',
            emoji: typeof t.emoji === 'string' && t.emoji ? t.emoji : EMOJIS[0],
            cor: CORES.includes(t.cor) ? t.cor : 'rosa',
            horario: typeof t.horario === 'string' ? t.horario : '',
            concluidaEm: typeof t.concluidaEm === 'number' ? t.concluidaEm : null,
        }))
    } catch {
        return []
    }
}

// #endregion
