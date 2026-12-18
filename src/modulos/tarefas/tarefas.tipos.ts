// #region Tipos das tarefas

/** Situação de uma tarefa no dia */
export type StatusTarefa = 'afazer' | 'pausada' | 'concluida'

/** Filtro exibido nas abas da lista */
export type FiltroTarefa = 'todas' | StatusTarefa

/** Cor pastel que enfeita o cartão */
export type CorTarefa = 'rosa' | 'lilas' | 'pessego' | 'menta' | 'ceu'

/** Uma tarefinha salva no aparelho */
export interface Tarefa {
    id: string
    titulo: string
    nota: string
    emoji: string
    cor: CorTarefa
    /** Horário "HH:MM" ou vazio */
    horario: string
    status: StatusTarefa
    /** Dia de criação "AAAA-MM-DD" */
    dia: string
    criadaEm: number
    concluidaEm: number | null
}

/** Dados do formulário de nova tarefa */
export interface NovaTarefa {
    titulo: string
    nota?: string
    emoji?: string
    cor?: CorTarefa
    horario?: string
}

// #endregion
