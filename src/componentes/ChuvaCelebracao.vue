<script setup lang="ts">
import { particulas } from '../compartilhado/celebracao'
</script>

<template>
    <div class="chuva-celebracao" aria-hidden="true">
        <span
            v-for="p in particulas"
            :key="p.id"
            class="chuva-celebracao__particula"
            :style="{
                left: `${p.x}px`,
                top: `${p.y}px`,
                fontSize: `${p.tamanho}px`,
                animationDelay: `${p.atraso}ms`,
                '--dx': `${p.dx}px`,
                '--dy': `${p.dy}px`,
                '--giro': `${p.giro}deg`,
            }"
        >{{ p.simbolo }}</span>
    </div>
</template>

<style scoped>
/* #region Chuva de celebração */
/* Camada por cima de tudo, sem capturar cliques */
.chuva-celebracao {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 100;
    overflow: hidden;
}

/* Cada coraçãozinho sai do ponto, sobe, cai e some */
.chuva-celebracao__particula {
    position: absolute;
    translate: -50% -50%;
    opacity: 0;
    animation: voar 1.15s cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}

@keyframes voar {
    0% {
        opacity: 1;
        transform: translate(0, 0) scale(0.4) rotate(0);
    }
    60% {
        opacity: 1;
        transform: translate(var(--dx), var(--dy)) scale(1.1) rotate(var(--giro));
    }
    100% {
        opacity: 0;
        transform: translate(var(--dx), calc(var(--dy) + 70px)) scale(0.9) rotate(var(--giro));
    }
}
/* #endregion */
</style>
