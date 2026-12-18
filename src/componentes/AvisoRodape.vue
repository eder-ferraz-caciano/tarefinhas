<script setup lang="ts">
import { avisoAtual, fecharAviso } from '../compartilhado/aviso'

// Executa a ação do aviso e fecha
function agir(): void {
    avisoAtual.value?.acao?.executar()
    fecharAviso()
}
</script>

<template>
    <div class="aviso-rodape" role="status" aria-live="polite">
        <Transition name="aviso">
            <div v-if="avisoAtual" :key="avisoAtual.id" class="aviso-rodape__caixa">
                <span class="aviso-rodape__texto">{{ avisoAtual.texto }}</span>
                <button v-if="avisoAtual.acao" type="button" class="aviso-rodape__acao" @click="agir">
                    {{ avisoAtual.acao.rotulo }}
                </button>
            </div>
        </Transition>
    </div>
</template>

<style scoped>
/* #region Aviso do rodapé */
/* Posição: acima do botão de nova tarefa */
.aviso-rodape {
    position: fixed;
    left: 0;
    right: 0;
    bottom: calc(104px + env(safe-area-inset-bottom));
    display: flex;
    justify-content: center;
    padding: 0 16px;
    z-index: 60;
    pointer-events: none;
}

/* Balão escuro e arredondado */
.aviso-rodape__caixa {
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: 420px;
    padding: 10px 10px 10px 20px;
    border-radius: 999px;
    background: #4a2340;
    color: #fff;
    font-weight: 700;
    box-shadow: 0 12px 30px -10px rgba(74, 35, 64, 0.55);
    pointer-events: auto;
}

.aviso-rodape__texto {
    font-size: 0.95rem;
}

/* Botão "Desfazer" */
.aviso-rodape__acao {
    border: 0;
    border-radius: 999px;
    padding: 8px 16px;
    background: #ffd6e8;
    color: #7a1f4e;
    font-weight: 800;
    white-space: nowrap;
    transition: transform 0.15s;
}

.aviso-rodape__acao:active {
    transform: scale(0.94);
}

/* Entrada saltitante */
.aviso-enter-active,
.aviso-leave-active {
    transition: opacity 0.25s, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.aviso-enter-from,
.aviso-leave-to {
    opacity: 0;
    transform: translateY(16px) scale(0.95);
}
/* #endregion */
</style>
