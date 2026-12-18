<script setup lang="ts">
import { ref } from 'vue'
import { CORES, EMOJIS, LIMITE_NOTA, LIMITE_TITULO } from '../tarefas.logica'
import type { CorTarefa, NovaTarefa } from '../tarefas.tipos'

const emit = defineEmits<{ salvar: [dados: NovaTarefa] }>()

const titulo = ref('')
const nota = ref('')
const emoji = ref(EMOJIS[0])
const cor = ref<CorTarefa>('rosa')
const horario = ref('')
const erro = ref(false)

// Nomes das cores para leitores de tela
const nomesCores: Record<CorTarefa, string> = {
    rosa: 'Rosa',
    lilas: 'Lilás',
    pessego: 'Pêssego',
    menta: 'Menta',
    ceu: 'Céu',
}

// Valida e envia; o título é obrigatório
function enviar(): void {
    if (!titulo.value.trim()) {
        erro.value = true
        return
    }
    emit('salvar', { titulo: titulo.value, nota: nota.value, emoji: emoji.value, cor: cor.value, horario: horario.value })
}
</script>

<template>
    <form class="formulario-tarefa" novalidate @submit.prevent="enviar">
        <!-- #region Título e nota -->
        <label class="formulario-tarefa__campo">
            <span class="formulario-tarefa__rotulo">O que vamos fazer? 💭</span>
            <input
                v-model="titulo"
                class="formulario-tarefa__entrada"
                :class="{ 'formulario-tarefa__entrada--erro': erro }"
                type="text"
                :maxlength="LIMITE_TITULO"
                placeholder="Ex.: Regar as plantinhas"
                :aria-invalid="erro"
                aria-describedby="erro-titulo"
                autocomplete="off"
                enterkeyhint="done"
                @input="erro = false"
            />
            <span v-if="erro" id="erro-titulo" class="formulario-tarefa__erro" role="alert">
                Dá um nome para a tarefinha 🥺
            </span>
        </label>

        <label class="formulario-tarefa__campo">
            <span class="formulario-tarefa__rotulo">Notinha <small class="formulario-tarefa__opcional">(opcional)</small></span>
            <textarea
                v-model="nota"
                class="formulario-tarefa__entrada formulario-tarefa__entrada--nota"
                :maxlength="LIMITE_NOTA"
                rows="2"
                placeholder="Algum detalhe?"
            ></textarea>
        </label>
        <!-- #endregion -->

        <!-- #region Emoji -->
        <fieldset class="formulario-tarefa__grupo">
            <legend class="formulario-tarefa__rotulo">Emoji</legend>
            <div class="formulario-tarefa__emojis">
                <label v-for="e in EMOJIS" :key="e" class="formulario-tarefa__opcao-emoji">
                    <input v-model="emoji" class="so-leitor" type="radio" name="emoji" :value="e" />
                    <span class="formulario-tarefa__bolha-emoji">{{ e }}</span>
                </label>
            </div>
        </fieldset>
        <!-- #endregion -->

        <!-- #region Cor e horário -->
        <div class="formulario-tarefa__linha">
            <fieldset class="formulario-tarefa__grupo">
                <legend class="formulario-tarefa__rotulo">Cor</legend>
                <div class="formulario-tarefa__cores">
                    <label v-for="c in CORES" :key="c" class="formulario-tarefa__opcao-cor">
                        <input v-model="cor" class="so-leitor" type="radio" name="cor" :value="c" />
                        <span class="formulario-tarefa__bolha-cor" :class="`formulario-tarefa__bolha-cor--${c}`">
                            <span class="so-leitor">{{ nomesCores[c] }}</span>
                        </span>
                    </label>
                </div>
            </fieldset>

            <label class="formulario-tarefa__campo formulario-tarefa__campo--horario">
                <span class="formulario-tarefa__rotulo">Horário <small class="formulario-tarefa__opcional">(opcional)</small></span>
                <input v-model="horario" class="formulario-tarefa__entrada" type="time" />
            </label>
        </div>
        <!-- #endregion -->

        <button type="submit" class="formulario-tarefa__salvar">
            Adicionar tarefinha <span aria-hidden="true">💖</span>
        </button>
    </form>
</template>

<style scoped>
/* #region Formulário */
.formulario-tarefa {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.formulario-tarefa__campo {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.formulario-tarefa__grupo {
    margin: 0;
    padding: 0;
    border: 0;
    min-width: 0;
}

.formulario-tarefa__rotulo {
    padding: 0;
    margin-bottom: 6px;
    font-weight: 800;
    font-size: 0.95rem;
}

.formulario-tarefa__campo .formulario-tarefa__rotulo {
    margin-bottom: 0;
}

.formulario-tarefa__opcional {
    color: var(--texto-suave);
    font-weight: 600;
}

.formulario-tarefa__entrada {
    width: 100%;
    padding: 13px 16px;
    border: 2px solid var(--borda);
    border-radius: var(--raio-p);
    background: #fffafc;
    font-size: 1rem;
    font-weight: 600;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.formulario-tarefa__entrada::placeholder {
    color: #a7849a;
}

.formulario-tarefa__entrada:focus {
    outline: none;
    border-color: var(--rosa-forte);
    box-shadow: 0 0 0 4px rgba(255, 143, 189, 0.25);
}

.formulario-tarefa__entrada--nota {
    resize: none;
}

.formulario-tarefa__entrada--erro {
    border-color: var(--destaque);
    animation: tremer 0.35s;
}

.formulario-tarefa__erro {
    color: var(--destaque-escuro);
    font-weight: 700;
    font-size: 0.88rem;
}

@keyframes tremer {
    25% {
        transform: translateX(-5px);
    }
    75% {
        transform: translateX(5px);
    }
}
/* #endregion */

/* #region Emojis */
.formulario-tarefa__emojis {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 8px;
}

.formulario-tarefa__opcao-emoji {
    cursor: pointer;
}

.formulario-tarefa__bolha-emoji {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    border: 2px solid transparent;
    border-radius: var(--raio-p);
    background: #fff4f8;
    font-size: 1.45rem;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s, border-color 0.2s;
}

.formulario-tarefa__opcao-emoji input:checked + .formulario-tarefa__bolha-emoji {
    border-color: var(--rosa-forte);
    background: var(--rosa);
    transform: scale(1.08);
}

.formulario-tarefa__opcao-emoji input:focus-visible + .formulario-tarefa__bolha-emoji,
.formulario-tarefa__opcao-cor input:focus-visible + .formulario-tarefa__bolha-cor {
    outline: 3px solid var(--foco);
    outline-offset: 2px;
}
/* #endregion */

/* #region Cores e horário */
.formulario-tarefa__linha {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: flex-end;
}

.formulario-tarefa__cores {
    display: flex;
    gap: 10px;
}

.formulario-tarefa__opcao-cor {
    cursor: pointer;
}

.formulario-tarefa__bolha-cor {
    display: block;
    width: 36px;
    height: 36px;
    border: 3px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--borda);
    transition: transform 0.2s, box-shadow 0.2s;
}

.formulario-tarefa__opcao-cor input:checked + .formulario-tarefa__bolha-cor {
    transform: scale(1.12);
    box-shadow: 0 0 0 3px var(--texto);
}

.formulario-tarefa__bolha-cor--rosa {
    background: var(--rosa-forte);
}

.formulario-tarefa__bolha-cor--lilas {
    background: var(--lilas-medio);
}

.formulario-tarefa__bolha-cor--pessego {
    background: var(--pessego-medio);
}

.formulario-tarefa__bolha-cor--menta {
    background: var(--menta-medio);
}

.formulario-tarefa__bolha-cor--ceu {
    background: var(--ceu-medio);
}

.formulario-tarefa__campo--horario {
    flex: 1;
    min-width: 140px;
}
/* #endregion */

/* #region Botão salvar */
.formulario-tarefa__salvar {
    margin-top: 4px;
    padding: 16px;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(135deg, #d63f84, #8f5cd6);
    color: #fff;
    font-size: 1.1rem;
    font-weight: 900;
    box-shadow: 0 10px 24px -10px rgba(214, 63, 132, 0.7);
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.formulario-tarefa__salvar:hover {
    transform: translateY(-2px);
}

.formulario-tarefa__salvar:active {
    transform: scale(0.97);
}

.formulario-tarefa__salvar:focus-visible {
    border-radius: 999px;
}
/* #endregion */
</style>
