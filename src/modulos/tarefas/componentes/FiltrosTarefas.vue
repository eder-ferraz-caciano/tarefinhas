<script setup lang="ts">
import type { FiltroTarefa } from '../tarefas.tipos'

defineProps<{ contagem: Record<FiltroTarefa, number> }>()
const filtro = defineModel<FiltroTarefa>({ required: true })

// Abas disponíveis
const abas: { valor: FiltroTarefa; rotulo: string; emoji: string }[] = [
    { valor: 'todas', rotulo: 'Todas', emoji: '💖' },
    { valor: 'afazer', rotulo: 'A fazer', emoji: '📝' },
    { valor: 'pausada', rotulo: 'Pausadas', emoji: '⏸️' },
    { valor: 'concluida', rotulo: 'Concluídas', emoji: '✅' },
]
</script>

<template>
    <nav class="filtros-tarefas" aria-label="Filtrar tarefas">
        <button
            v-for="aba in abas"
            :key="aba.valor"
            type="button"
            class="filtros-tarefas__aba"
            :class="{ 'filtros-tarefas__aba--ativa': filtro === aba.valor }"
            :aria-pressed="filtro === aba.valor"
            @click="filtro = aba.valor"
        >
            <span aria-hidden="true">{{ aba.emoji }}</span>
            {{ aba.rotulo }}
            <span class="filtros-tarefas__numero">{{ contagem[aba.valor] }}</span>
        </button>
    </nav>
</template>

<style scoped>
/* #region Filtros */
/* Grade 2x2 no celular, uma linha no desktop: nunca estoura a tela */
.filtros-tarefas {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
}

@media (min-width: 560px) {
    .filtros-tarefas {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
}

.filtros-tarefas__aba {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 0;
    padding: 9px 10px;
    white-space: nowrap;
    border: 2px solid var(--borda);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.85);
    color: var(--texto-suave);
    font-weight: 800;
    font-size: 0.92rem;
    transition: background 0.2s, color 0.2s, transform 0.2s, border-color 0.2s;
}

.filtros-tarefas__aba:active {
    transform: scale(0.95);
}

.filtros-tarefas__aba--ativa {
    background: var(--texto);
    border-color: var(--texto);
    color: #fff;
}

/* Bolinha com a quantidade */
.filtros-tarefas__numero {
    min-width: 22px;
    padding: 1px 6px;
    border-radius: 999px;
    background: var(--rosa);
    color: var(--destaque-escuro);
    font-size: 0.78rem;
    text-align: center;
}

.filtros-tarefas__aba--ativa .filtros-tarefas__numero {
    background: #ffd6e8;
    color: #7a1f4e;
}
/* #endregion */
</style>
