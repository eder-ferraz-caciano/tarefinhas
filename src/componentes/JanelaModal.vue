<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

const props = defineProps<{ aberta: boolean; titulo: string }>()
const emit = defineEmits<{ fechar: [] }>()
const caixa = ref<HTMLElement | null>(null)
let focoAnterior: HTMLElement | null = null

// Ao abrir, guarda o foco e foca o primeiro campo; ao fechar, devolve
watch(
    () => props.aberta,
    async (aberta) => {
        if (aberta) {
            focoAnterior = document.activeElement as HTMLElement | null
            await nextTick()
            caixa.value?.querySelector<HTMLElement>('input, textarea, button')?.focus()
        } else {
            focoAnterior?.focus()
        }
    },
)

// Mantém o Tab dentro da janela e fecha no Esc
function teclar(evento: KeyboardEvent): void {
    if (evento.key === 'Escape') {
        emit('fechar')
        return
    }
    if (evento.key !== 'Tab' || !caixa.value) return
    const focaveis = caixa.value.querySelectorAll<HTMLElement>('input, textarea, button, [tabindex="0"]')
    const primeiro = focaveis[0]
    const ultimo = focaveis[focaveis.length - 1]
    if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault()
        ultimo.focus()
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primeiro.focus()
    }
}
</script>

<template>
    <Teleport to="body">
        <Transition name="janela">
            <div v-if="aberta" class="janela-modal" @keydown="teclar">
                <div class="janela-modal__fundo" @click="emit('fechar')"></div>
                <section ref="caixa" class="janela-modal__caixa" role="dialog" aria-modal="true" :aria-label="titulo">
                    <span class="janela-modal__alca" aria-hidden="true"></span>
                    <header class="janela-modal__cabecalho">
                        <h2 class="janela-modal__titulo">{{ titulo }}</h2>
                        <button type="button" class="janela-modal__fechar" aria-label="Fechar" @click="emit('fechar')">✕</button>
                    </header>
                    <slot />
                </section>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
/* #region Janela modal */
/* No celular vira uma "gaveta" que sobe do rodapé */
.janela-modal {
    position: fixed;
    inset: 0;
    z-index: 80;
    display: flex;
    align-items: flex-end;
    justify-content: center;
}

.janela-modal__fundo {
    position: absolute;
    inset: 0;
    background: rgba(74, 35, 64, 0.32);
    backdrop-filter: blur(3px);
}

.janela-modal__caixa {
    position: relative;
    width: 100%;
    max-width: 520px;
    max-height: 92dvh;
    overflow-y: auto;
    padding: 10px 22px calc(24px + env(safe-area-inset-bottom));
    border-radius: var(--raio-g) var(--raio-g) 0 0;
    background: var(--superficie);
    box-shadow: 0 -10px 40px -10px rgba(214, 63, 132, 0.35);
}

/* Tracinho de "arrastar" decorativo */
.janela-modal__alca {
    display: block;
    width: 44px;
    height: 5px;
    margin: 0 auto 8px;
    border-radius: 99px;
    background: var(--borda);
}

.janela-modal__cabecalho {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}

.janela-modal__titulo {
    margin: 0;
    font-size: 1.35rem;
    font-weight: 900;
}

.janela-modal__fechar {
    width: 40px;
    height: 40px;
    border: 0;
    border-radius: 50%;
    background: var(--rosa);
    color: var(--destaque-escuro);
    font-weight: 900;
    transition: transform 0.2s;
}

.janela-modal__fechar:hover {
    transform: rotate(90deg);
}

/* Animação de entrada */
.janela-enter-active,
.janela-leave-active {
    transition: opacity 0.25s;
}

.janela-enter-active .janela-modal__caixa,
.janela-leave-active .janela-modal__caixa {
    transition: transform 0.35s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.janela-enter-from,
.janela-leave-to {
    opacity: 0;
}

.janela-enter-from .janela-modal__caixa,
.janela-leave-to .janela-modal__caixa {
    transform: translateY(60%);
}

/* Desktop: caixa centralizada */
@media (min-width: 640px) {
    .janela-modal {
        align-items: center;
    }

    .janela-modal__caixa {
        border-radius: var(--raio-g);
        padding-bottom: 26px;
    }

    .janela-modal__alca {
        display: none;
    }

    .janela-enter-from .janela-modal__caixa,
    .janela-leave-to .janela-modal__caixa {
        transform: translateY(20px) scale(0.94);
    }
}
/* #endregion */
</style>
