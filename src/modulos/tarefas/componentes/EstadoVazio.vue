<script setup lang="ts">
import { computed } from 'vue'
import type { FiltroTarefa } from '../tarefas.tipos'

const props = defineProps<{ filtro: FiltroTarefa }>()

// Mensagem fofa conforme a aba
const conteudo = computed(() => {
    switch (props.filtro) {
        case 'afazer':
            return { emoji: '🛋️', titulo: 'Nada pendente!', texto: 'Hora de descansar um pouquinho.' }
        case 'pausada':
            return { emoji: '🧸', titulo: 'Nenhuma pausa', texto: 'Tudo andando direitinho.' }
        case 'concluida':
            return { emoji: '🌱', titulo: 'Ainda nada concluído', texto: 'A primeira vitória do dia está logo ali.' }
        default:
            return { emoji: '🐰', titulo: 'Seu dia está livrinho', texto: 'Toque em “Nova tarefa” para começar.' }
    }
})
</script>

<template>
    <div class="estado-vazio">
        <span class="estado-vazio__emoji" aria-hidden="true">{{ conteudo.emoji }}</span>
        <p class="estado-vazio__titulo">{{ conteudo.titulo }}</p>
        <p class="estado-vazio__texto">{{ conteudo.texto }}</p>
    </div>
</template>

<style scoped>
/* #region Estado vazio */
.estado-vazio {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 20px;
    border: 2px dashed #f3c4da;
    border-radius: var(--raio-g);
    background: rgba(255, 255, 255, 0.6);
    text-align: center;
}

/* Bichinho pulando */
.estado-vazio__emoji {
    display: grid;
    place-items: center;
    width: 92px;
    height: 92px;
    margin-bottom: 12px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--rosa), var(--lilas));
    font-size: 3rem;
    animation: pular 2.4s ease-in-out infinite;
}

.estado-vazio__titulo {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 900;
}

.estado-vazio__texto {
    margin: 4px 0 0;
    color: var(--texto-suave);
    font-weight: 600;
}

@keyframes pular {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-8px);
    }
}
/* #endregion */
</style>
