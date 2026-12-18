import { describe, expect, it } from 'vitest'
import {
    alternarConclusao,
    alternarPausa,
    contarPorFiltro,
    criarTarefa,
    diaLocal,
    filtrarTarefas,
    lerTarefas,
    ordenarTarefas,
    progressoDoDia,
    removerTarefa,
    restaurarTarefa,
    tarefasDoDia,
} from './tarefas.logica'
import type { Tarefa } from './tarefas.tipos'

// #region Apoio

// Cria uma tarefa válida para os testes
function nova(titulo: string, extra: Partial<Tarefa> = {}): Tarefa {
    const t = criarTarefa({ titulo }, new Date(2026, 11, 17, 9))
    if (!t) throw new Error('falhou')
    return { ...t, ...extra }
}

// #endregion

describe('criarTarefa', () => {
    it('cria com valores padrão e título aparado', () => {
        const t = nova('  Regar plantas  ')
        expect(t.titulo).toBe('Regar plantas')
        expect(t.status).toBe('afazer')
        expect(t.dia).toBe('2026-12-17')
        expect(t.cor).toBe('rosa')
        expect(t.horario).toBe('')
    })

    it('recusa título vazio', () => {
        expect(criarTarefa({ titulo: '   ' })).toBeNull()
    })

    it('ignora horário inválido e aceita válido', () => {
        expect(criarTarefa({ titulo: 'a', horario: '9h' })?.horario).toBe('')
        expect(criarTarefa({ titulo: 'a', horario: '09:30' })?.horario).toBe('09:30')
    })
})

describe('status', () => {
    it('conclui e reabre', () => {
        const t = nova('a')
        let lista = alternarConclusao([t], t.id)
        expect(lista[0].status).toBe('concluida')
        expect(lista[0].concluidaEm).not.toBeNull()
        lista = alternarConclusao(lista, t.id)
        expect(lista[0].status).toBe('afazer')
        expect(lista[0].concluidaEm).toBeNull()
    })

    it('pausa e retoma, mas não pausa concluída', () => {
        const t = nova('a')
        let lista = alternarPausa([t], t.id)
        expect(lista[0].status).toBe('pausada')
        lista = alternarPausa(lista, t.id)
        expect(lista[0].status).toBe('afazer')
        const feita = nova('b', { status: 'concluida' })
        expect(alternarPausa([feita], feita.id)[0].status).toBe('concluida')
    })

    it('não muta a lista original', () => {
        const lista = [nova('a')]
        alternarConclusao(lista, lista[0].id)
        expect(lista[0].status).toBe('afazer')
    })
})

describe('excluir e desfazer', () => {
    it('remove e restaura na mesma posição', () => {
        const lista = [nova('a'), nova('b'), nova('c')]
        const { lista: sem, removida, indice } = removerTarefa(lista, lista[1].id)
        expect(sem.map((t) => t.titulo)).toEqual(['a', 'c'])
        expect(indice).toBe(1)
        const de_volta = restaurarTarefa(sem, removida as Tarefa, indice)
        expect(de_volta.map((t) => t.titulo)).toEqual(['a', 'b', 'c'])
        expect(restaurarTarefa(de_volta, removida as Tarefa, indice)).toHaveLength(3)
    })

    it('ignora id inexistente', () => {
        const lista = [nova('a')]
        expect(removerTarefa(lista, 'x').removida).toBeNull()
    })
})

describe('lista do dia', () => {
    it('mostra as de hoje e as pendentes antigas', () => {
        const lista = [
            nova('hoje'),
            nova('ontem pendente', { dia: '2026-12-16' }),
            nova('ontem feita', { dia: '2026-12-16', status: 'concluida' }),
        ]
        expect(tarefasDoDia(lista, '2026-12-17').map((t) => t.titulo)).toEqual(['hoje', 'ontem pendente'])
    })

    it('ordena por status, horário e criação', () => {
        const lista = [
            nova('feita', { status: 'concluida', criadaEm: 1 }),
            nova('sem hora', { criadaEm: 2 }),
            nova('pausada', { status: 'pausada', criadaEm: 3 }),
            nova('8h', { horario: '08:00', criadaEm: 4 }),
        ]
        expect(ordenarTarefas(lista).map((t) => t.titulo)).toEqual(['8h', 'sem hora', 'pausada', 'feita'])
    })

    it('filtra, conta e calcula progresso', () => {
        const lista = [nova('a'), nova('b', { status: 'concluida' }), nova('c', { status: 'pausada' })]
        expect(filtrarTarefas(lista, 'pausada')).toHaveLength(1)
        expect(filtrarTarefas(lista, 'todas')).toHaveLength(3)
        expect(contarPorFiltro(lista)).toEqual({ todas: 3, afazer: 1, pausada: 1, concluida: 1 })
        expect(progressoDoDia(lista)).toEqual({ feitas: 1, total: 3, percentual: 33 })
        expect(progressoDoDia([])).toEqual({ feitas: 0, total: 0, percentual: 0 })
    })

    it('formata o dia local', () => {
        expect(diaLocal(new Date(2026, 0, 5))).toBe('2026-01-05')
    })
})

describe('lerTarefas', () => {
    it('lida com vazio, lixo e itens inválidos', () => {
        expect(lerTarefas(null)).toEqual([])
        expect(lerTarefas('{oops')).toEqual([])
        expect(lerTarefas('{"a":1}')).toEqual([])
        const valida = nova('ok')
        const lidas = lerTarefas(JSON.stringify([valida, { id: 1 }, { ...valida, id: 'z', cor: 'roxo' }]))
        expect(lidas).toHaveLength(2)
        expect(lidas[1].cor).toBe('rosa')
    })
})
