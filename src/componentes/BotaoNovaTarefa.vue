<script setup lang="ts">
import { ref } from 'vue'
import { celebrar, centroDe } from '../compartilhado/celebracao'

const emit = defineEmits<{ abrir: [] }>()
const botao = ref<HTMLButtonElement | null>(null)
const apertado = ref(false)

// Solta coraçõezinhos, dá um "squish" e abre o formulário
function clicar(): void {
    const { x, y } = centroDe(botao.value)
    celebrar(x, y, 'coracoes')
    apertado.value = true
    setTimeout(() => (apertado.value = false), 400)
    emit('abrir')
}

defineExpose({ focar: () => botao.value?.focus() })
</script>

<template>
    <button
        ref="botao"
        type="button"
        class="botao-nova-tarefa"
        :class="{ 'botao-nova-tarefa--apertado': apertado }"
        aria-label="Criar nova tarefa"
        @click="clicar"
    >
        <span class="botao-nova-tarefa__mais" aria-hidden="true">+</span>
        <span class="botao-nova-tarefa__texto">Nova tarefa</span>
        <span class="botao-nova-tarefa__brilho" aria-hidden="true"></span>
        <span class="botao-nova-tarefa__estrela" aria-hidden="true">✨</span>
    </button>
</template>

<style scoped>
/* #region Botão de nova tarefa */
/* Pílula flutuante com degradê rosa → lilás */
.botao-nova-tarefa {
    position: fixed;
    left: 50%;
    bottom: calc(22px + env(safe-area-inset-bottom));
    translate: -50% 0;
    z-index: 50;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 26px 10px 10px;
    border: 3px solid #fff;
    border-radius: 999px;
    background: linear-gradient(135deg, #e0529a 0%, #b65ccf 60%, #8f5cd6 100%);
    color: #fff;
    font-size: 1.12rem;
    font-weight: 900;
    letter-spacing: 0.01em;
    white-space: nowrap;
    overflow: hidden;
    box-shadow:
        0 14px 30px -8px rgba(214, 63, 132, 0.55),
        0 0 0 6px rgba(255, 143, 189, 0.18);
    animation: flutuar 3.2s ease-in-out infinite;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s;
}

.botao-nova-tarefa:hover {
    transform: translateY(-3px) scale(1.04);
    box-shadow:
        0 18px 36px -8px rgba(214, 63, 132, 0.6),
        0 0 0 8px rgba(255, 143, 189, 0.25);
}

.botao-nova-tarefa:focus-visible {
    outline: 3px solid var(--foco);
    outline-offset: 4px;
    border-radius: 999px;
}

/* Squish ao clicar */
.botao-nova-tarefa--apertado {
    animation: apertar 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Bolinha branca com o "+" */
.botao-nova-tarefa__mais {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #fff;
    color: var(--destaque);
    font-size: 1.8rem;
    line-height: 1;
    font-weight: 900;
    transition: rotate 0.3s;
}

.botao-nova-tarefa:hover .botao-nova-tarefa__mais {
    rotate: 90deg;
}

.botao-nova-tarefa__texto {
    position: relative;
    z-index: 1;
}

/* Faixa de luz que passa de tempos em tempos */
.botao-nova-tarefa__brilho {
    position: absolute;
    top: 0;
    bottom: 0;
    left: -60%;
    width: 40%;
    background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.55), transparent);
    transform: skewX(-20deg);
    animation: brilhar 3.6s ease-in-out infinite;
    pointer-events: none;
}

/* Estrelinha piscando no canto */
.botao-nova-tarefa__estrela {
    position: absolute;
    top: 3px;
    right: 9px;
    font-size: 0.75rem;
    animation: piscar 1.8s ease-in-out infinite;
}

@keyframes flutuar {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-5px);
    }
}

@keyframes apertar {
    0% {
        transform: scale(1);
    }
    35% {
        transform: scale(0.88, 0.94);
    }
    100% {
        transform: scale(1);
    }
}

@keyframes brilhar {
    0%,
    55% {
        left: -60%;
    }
    100% {
        left: 130%;
    }
}

@keyframes piscar {
    0%,
    100% {
        opacity: 0.3;
        transform: scale(0.8);
    }
    50% {
        opacity: 1;
        transform: scale(1.15);
    }
}

/* Desktop: vai para o canto */
@media (min-width: 900px) {
    .botao-nova-tarefa {
        left: auto;
        right: 40px;
        bottom: 40px;
        translate: 0 0;
    }
}
/* #endregion */
</style>
