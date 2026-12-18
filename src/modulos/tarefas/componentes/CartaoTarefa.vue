<script setup lang="ts">
import { computed } from 'vue'
import type { Tarefa } from '../tarefas.tipos'

const props = defineProps<{ tarefa: Tarefa }>()
const emit = defineEmits<{
    concluir: [evento: MouseEvent]
    pausar: []
    excluir: []
}>()

const concluida = computed(() => props.tarefa.status === 'concluida')
const pausada = computed(() => props.tarefa.status === 'pausada')
</script>

<template>
    <article
        class="cartao-tarefa"
        :class="[`cartao-tarefa--${tarefa.cor}`, `cartao-tarefa--${tarefa.status}`]"
    >
        <!-- #region Botão de concluir (bolinha com emoji) -->
        <button
            type="button"
            class="cartao-tarefa__concluir"
            :aria-label="concluida ? `Desmarcar ${tarefa.titulo}` : `Concluir ${tarefa.titulo}`"
            :aria-pressed="concluida"
            @click="emit('concluir', $event)"
        >
            <span class="cartao-tarefa__emoji" aria-hidden="true">{{ concluida ? '✓' : tarefa.emoji }}</span>
        </button>
        <!-- #endregion -->

        <!-- #region Textos -->
        <div class="cartao-tarefa__corpo">
            <h3 class="cartao-tarefa__titulo">{{ tarefa.titulo }}</h3>
            <p v-if="tarefa.nota" class="cartao-tarefa__nota">{{ tarefa.nota }}</p>
            <div v-if="tarefa.horario || pausada" class="cartao-tarefa__etiquetas">
                <span v-if="tarefa.horario" class="cartao-tarefa__etiqueta">
                    <span aria-hidden="true">⏰</span> {{ tarefa.horario }}
                </span>
                <span v-if="pausada" class="cartao-tarefa__etiqueta cartao-tarefa__etiqueta--pausa">
                    <span aria-hidden="true">💤</span> pausada
                </span>
            </div>
        </div>
        <!-- #endregion -->

        <!-- #region Ações -->
        <div class="cartao-tarefa__acoes">
            <button
                v-if="!concluida"
                type="button"
                class="cartao-tarefa__acao"
                :aria-label="pausada ? `Retomar ${tarefa.titulo}` : `Pausar ${tarefa.titulo}`"
                :title="pausada ? 'Retomar' : 'Pausar'"
                @click="emit('pausar')"
            >
                <svg v-if="pausada" viewBox="0 0 24 24" class="cartao-tarefa__icone" aria-hidden="true">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
                <svg v-else viewBox="0 0 24 24" class="cartao-tarefa__icone" aria-hidden="true">
                    <rect x="6" y="5" width="4.2" height="14" rx="2" />
                    <rect x="13.8" y="5" width="4.2" height="14" rx="2" />
                </svg>
            </button>
            <button
                type="button"
                class="cartao-tarefa__acao cartao-tarefa__acao--excluir"
                :aria-label="`Excluir ${tarefa.titulo}`"
                title="Excluir"
                @click="emit('excluir')"
            >
                <svg viewBox="0 0 24 24" class="cartao-tarefa__icone" aria-hidden="true">
                    <path
                        d="M9 3.5h6a1 1 0 0 1 1 1V6h3.5a1 1 0 1 1 0 2h-.6l-.8 11a2.5 2.5 0 0 1-2.5 2.3H8.4A2.5 2.5 0 0 1 5.9 19L5.1 8h-.6a1 1 0 1 1 0-2H8V4.5a1 1 0 0 1 1-1Zm1 2.5h4v-.5h-4V6Z"
                    />
                </svg>
            </button>
        </div>
        <!-- #endregion -->
    </article>
</template>

<style scoped>
/* #region Cartão da tarefa */
/* Cada cor define o tom do cartão e da bolinha */
.cartao-tarefa {
    --tom: var(--rosa);
    --tom-medio: var(--rosa-forte);
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 12px 14px 14px;
    border: 2px solid #fff;
    border-radius: var(--raio-m);
    background: linear-gradient(110deg, var(--tom) 0%, #ffffff 70%);
    box-shadow: var(--sombra-leve);
    transition: opacity 0.3s, transform 0.25s, box-shadow 0.25s;
}

.cartao-tarefa--lilas {
    --tom: var(--lilas);
    --tom-medio: var(--lilas-medio);
}

.cartao-tarefa--pessego {
    --tom: var(--pessego);
    --tom-medio: var(--pessego-medio);
}

.cartao-tarefa--menta {
    --tom: var(--menta);
    --tom-medio: var(--menta-medio);
}

.cartao-tarefa--ceu {
    --tom: var(--ceu);
    --tom-medio: var(--ceu-medio);
}

@media (hover: hover) {
    .cartao-tarefa:hover {
        transform: translateY(-2px);
        box-shadow: var(--sombra);
    }
}

/* Concluída: mais apagadinha */
.cartao-tarefa--concluida {
    background: rgba(255, 255, 255, 0.75);
}

/* Pausada: borda tracejada */
.cartao-tarefa--pausada {
    border: 2px dashed var(--tom-medio);
    background: linear-gradient(110deg, var(--tom) 0%, #ffffff 90%);
}
/* #endregion */

/* #region Bolinha de concluir */
.cartao-tarefa__concluir {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    padding: 0;
    border: 3px solid var(--tom-medio);
    border-radius: 50%;
    background: #fff;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.25s, border-color 0.25s;
}

.cartao-tarefa__concluir:hover {
    transform: scale(1.08);
}

.cartao-tarefa__concluir:active {
    transform: scale(0.9);
}

.cartao-tarefa--concluida .cartao-tarefa__concluir {
    border-color: var(--destaque);
    background: linear-gradient(135deg, #e0529a, #8f5cd6);
    animation: estalar 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.cartao-tarefa__emoji {
    font-size: 1.55rem;
    line-height: 1;
}

.cartao-tarefa--concluida .cartao-tarefa__emoji {
    color: #fff;
    font-weight: 900;
    font-size: 1.5rem;
}

.cartao-tarefa--pausada .cartao-tarefa__emoji {
    filter: grayscale(0.6);
    opacity: 0.7;
}

@keyframes estalar {
    0% {
        transform: scale(0.6);
    }
    100% {
        transform: scale(1);
    }
}
/* #endregion */

/* #region Textos */
.cartao-tarefa__corpo {
    flex: 1;
    min-width: 0;
}

.cartao-tarefa__titulo {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    line-height: 1.25;
    overflow-wrap: anywhere;
}

/* Risquinho rosa sobre o título concluído */
.cartao-tarefa--concluida .cartao-tarefa__titulo {
    color: var(--texto-suave);
    text-decoration: line-through;
    text-decoration-color: var(--rosa-forte);
    text-decoration-thickness: 2px;
}

.cartao-tarefa__nota {
    margin: 3px 0 0;
    color: var(--texto-suave);
    font-size: 0.9rem;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
}

.cartao-tarefa__etiquetas {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 7px;
}

.cartao-tarefa__etiqueta {
    padding: 2px 9px;
    border-radius: 999px;
    background: #fff;
    color: var(--texto-suave);
    font-size: 0.78rem;
    font-weight: 800;
}

.cartao-tarefa__etiqueta--pausa {
    background: var(--lilas);
    color: #6a3fb0;
}
/* #endregion */

/* #region Ações */
.cartao-tarefa__acoes {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex-shrink: 0;
}

.cartao-tarefa__acao {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    padding: 0;
    border: 0;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.95);
    color: #7a4fc0;
    box-shadow: 0 2px 6px -2px rgba(143, 92, 214, 0.3);
    transition: transform 0.2s, background 0.2s;
}

.cartao-tarefa__acao:hover {
    background: var(--lilas);
}

.cartao-tarefa__acao:active {
    transform: scale(0.9);
}

.cartao-tarefa__acao--excluir {
    color: #c0386f;
}

.cartao-tarefa__acao--excluir:hover {
    background: var(--rosa);
}

.cartao-tarefa__icone {
    width: 18px;
    height: 18px;
    fill: currentColor;
}
/* #endregion */
</style>
