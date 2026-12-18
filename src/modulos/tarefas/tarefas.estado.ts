import { computed, ref, watch } from 'vue'
import {
    CHAVE_ARMAZENAMENTO,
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
import type { FiltroTarefa, NovaTarefa, Tarefa } from './tarefas.tipos'

// #region Estado compartilhado

const tarefas = ref<Tarefa[]>(lerTarefas(localStorage.getItem(CHAVE_ARMAZENAMENTO)))
const filtro = ref<FiltroTarefa>('todas')
const hoje = ref(diaLocal())

// Salva no aparelho a cada mudança
watch(tarefas, (lista) => localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(lista)), { deep: true })

// Atualiza o "hoje" quando o app volta ao foco (virou o dia)
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) hoje.value = diaLocal()
})

// #endregion

// #region Composable

/** Estado e ações das tarefinhas */
export function useTarefas() {
    // Tarefas que aparecem hoje
    const doDia = computed(() => ordenarTarefas(tarefasDoDia(tarefas.value, hoje.value)))
    // Lista visível conforme a aba
    const visiveis = computed(() => filtrarTarefas(doDia.value, filtro.value))
    // Números das abas
    const contagem = computed(() => contarPorFiltro(doDia.value))
    // Progresso "3 de 5"
    const progresso = computed(() => progressoDoDia(doDia.value))

    // Adiciona uma tarefa; devolve se deu certo
    function adicionar(dados: NovaTarefa): boolean {
        const nova = criarTarefa(dados)
        if (!nova) return false
        tarefas.value = [...tarefas.value, nova]
        return true
    }

    // Conclui/reabre e diz se acabou de concluir
    function concluir(id: string): boolean {
        tarefas.value = alternarConclusao(tarefas.value, id)
        return tarefas.value.find((t) => t.id === id)?.status === 'concluida'
    }

    // Pausa ou retoma
    function pausar(id: string): void {
        tarefas.value = alternarPausa(tarefas.value, id)
    }

    // Exclui e devolve uma função para desfazer
    function excluir(id: string): (() => void) | null {
        const { lista, removida, indice } = removerTarefa(tarefas.value, id)
        if (!removida) return null
        tarefas.value = lista
        return () => {
            tarefas.value = restaurarTarefa(tarefas.value, removida, indice)
        }
    }

    return { filtro, visiveis, contagem, progresso, adicionar, concluir, pausar, excluir }
}

// #endregion
