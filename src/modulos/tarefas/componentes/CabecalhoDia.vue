<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ feitas: number; total: number; percentual: number }>()

// Saudação conforme a hora
const saudacao = computed(() => {
    const hora = new Date().getHours()
    if (hora < 5) return { texto: 'Boa noite', emoji: '🌙' }
    if (hora < 12) return { texto: 'Bom dia', emoji: '🌷' }
    if (hora < 18) return { texto: 'Boa tarde', emoji: '🌼' }
    return { texto: 'Boa noite', emoji: '🌙' }
})

// Data por extenso, ex.: "quinta-feira, 17 de dezembro"
const dataHoje = computed(() =>
    new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }),
)

// Frase de incentivo conforme o progresso
const incentivo = computed(() => {
    if (!props.total) return 'Que tal planejar o dia? 💭'
    if (props.feitas === props.total) return 'Tudo feito! Você arrasou 🎉'
    if (props.percentual >= 50) return 'Mais da metade, continua assim! 💪'
    if (props.feitas > 0) return 'Um passinho de cada vez 🐾'
    return 'Bora começar? Você consegue! ✨'
})

// Ângulo do anel de progresso
const anel = computed(() => `${props.percentual * 3.6}deg`)
</script>

<template>
    <header class="cabecalho-dia">
        <div class="cabecalho-dia__topo">
            <div class="cabecalho-dia__textos">
                <p class="cabecalho-dia__data">{{ dataHoje }}</p>
                <h1 class="cabecalho-dia__saudacao">
                    {{ saudacao.texto }}, flor <span aria-hidden="true">{{ saudacao.emoji }}</span>
                </h1>
            </div>
            <span class="cabecalho-dia__logo" aria-hidden="true">🌸</span>
        </div>

        <section class="cabecalho-dia__progresso" aria-label="Progresso do dia">
            <div
                class="cabecalho-dia__anel"
                :style="{ '--anel': anel }"
                role="progressbar"
                :aria-valuenow="percentual"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-label="`${feitas} de ${total} tarefas concluídas`"
            >
                <span class="cabecalho-dia__percentual">{{ percentual }}%</span>
            </div>
            <div class="cabecalho-dia__resumo">
                <p class="cabecalho-dia__contagem">{{ feitas }} de {{ total }} <span aria-hidden="true">🌸</span></p>
                <p class="cabecalho-dia__incentivo">{{ incentivo }}</p>
            </div>
        </section>
    </header>
</template>

<style scoped>
/* #region Cabeçalho do dia */
.cabecalho-dia {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.cabecalho-dia__topo {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.cabecalho-dia__data {
    margin: 0 0 2px;
    color: var(--texto-suave);
    font-weight: 700;
    font-size: 0.95rem;
}

/* Só a primeira letra maiúscula */
.cabecalho-dia__data::first-letter {
    text-transform: uppercase;
}

.cabecalho-dia__saudacao {
    margin: 0;
    font-size: clamp(1.7rem, 6vw, 2.3rem);
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: -0.01em;
}

/* Florzinha que gira devagar */
.cabecalho-dia__logo {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: #fff;
    font-size: 1.8rem;
    box-shadow: var(--sombra-leve);
    animation: girar 12s linear infinite;
}

/* Cartão com anel de progresso */
.cabecalho-dia__progresso {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 16px 20px;
    border-radius: var(--raio-g);
    background: linear-gradient(135deg, #ffffff 0%, #fff0f7 100%);
    border: 2px solid #fff;
    box-shadow: var(--sombra);
}

.cabecalho-dia__anel {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 74px;
    height: 74px;
    border-radius: 50%;
    background: conic-gradient(var(--destaque) 0deg, var(--lilas-forte) var(--anel), var(--rosa) var(--anel));
    transition: background 0.6s;
}

/* Miolo branco do anel */
.cabecalho-dia__percentual {
    display: grid;
    place-items: center;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #fff;
    font-weight: 900;
    font-size: 1rem;
}

.cabecalho-dia__contagem {
    margin: 0;
    font-size: 1.4rem;
    font-weight: 900;
}

.cabecalho-dia__incentivo {
    margin: 2px 0 0;
    color: var(--texto-suave);
    font-weight: 700;
}

@keyframes girar {
    to {
        rotate: 360deg;
    }
}
/* #endregion */
</style>
