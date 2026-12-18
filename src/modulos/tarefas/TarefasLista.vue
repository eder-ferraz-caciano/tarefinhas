<script setup lang="ts">
import { ref } from 'vue'
import BotaoNovaTarefa from '../../componentes/BotaoNovaTarefa.vue'
import JanelaModal from '../../componentes/JanelaModal.vue'
import { celebrar, centroDe } from '../../compartilhado/celebracao'
import { mostrarAviso } from '../../compartilhado/aviso'
import CabecalhoDia from './componentes/CabecalhoDia.vue'
import FiltrosTarefas from './componentes/FiltrosTarefas.vue'
import CartaoTarefa from './componentes/CartaoTarefa.vue'
import EstadoVazio from './componentes/EstadoVazio.vue'
import FormularioTarefa from './componentes/FormularioTarefa.vue'
import { useTarefas } from './tarefas.estado'
import type { NovaTarefa, Tarefa } from './tarefas.tipos'

// #region Estado

const { filtro, visiveis, contagem, progresso, adicionar, concluir, pausar, excluir } = useTarefas()
const formularioAberto = ref(false)

// #endregion

// #region Ações

// Salva a nova tarefa, fecha o formulário e comemora
function salvar(dados: NovaTarefa): void {
    if (!adicionar(dados)) return
    formularioAberto.value = false
    if (filtro.value === 'concluida' || filtro.value === 'pausada') filtro.value = 'todas'
    mostrarAviso('Tarefinha criada! 🌸')
}

// Conclui com chuva de confete; se fechou o dia, festa maior
function aoConcluir(tarefa: Tarefa, evento: MouseEvent): void {
    const acabouDeConcluir = concluir(tarefa.id)
    if (!acabouDeConcluir) return
    const { x, y } = centroDe(evento.currentTarget as Element)
    celebrar(x, y, 'confete')
    if (progresso.value.total > 0 && progresso.value.feitas === progresso.value.total) {
        setTimeout(() => celebrar(window.innerWidth / 2, window.innerHeight / 3, 'confete'), 250)
        mostrarAviso('Dia completo! Você é incrível 🎉')
    } else {
        const frases = ['Arrasou! 💖', 'Uhuul, mais uma! 🌸', 'Que orgulho! ✨', 'Mandou bem! 🎀']
        mostrarAviso(frases[Math.floor(Math.random() * frases.length)], undefined, 2500)
    }
}

// Pausa/retoma com aviso
function aoPausar(tarefa: Tarefa): void {
    const vaiPausar = tarefa.status !== 'pausada'
    pausar(tarefa.id)
    mostrarAviso(vaiPausar ? 'Tarefa pausada 💤' : 'De volta à ação! ✨')
}

// Exclui e oferece desfazer
function aoExcluir(tarefa: Tarefa): void {
    const desfazer = excluir(tarefa.id)
    if (desfazer) mostrarAviso('Tarefa excluída 🗑️', { rotulo: 'Desfazer', executar: desfazer })
}

// #endregion
</script>

<template>
    <main class="tarefas-lista">
        <CabecalhoDia :feitas="progresso.feitas" :total="progresso.total" :percentual="progresso.percentual" />

        <FiltrosTarefas v-model="filtro" :contagem="contagem" />

        <h2 class="so-leitor">Lista de tarefas</h2>
        <TransitionGroup v-if="visiveis.length" tag="ul" name="lista" class="tarefas-lista__itens">
            <li v-for="tarefa in visiveis" :key="tarefa.id" class="tarefas-lista__item">
                <CartaoTarefa
                    :tarefa="tarefa"
                    @concluir="aoConcluir(tarefa, $event)"
                    @pausar="aoPausar(tarefa)"
                    @excluir="aoExcluir(tarefa)"
                />
            </li>
        </TransitionGroup>
        <EstadoVazio v-else :filtro="filtro" />

        <p class="tarefas-lista__rodape">feito com <span aria-label="amor">💗</span> para você</p>
    </main>

    <BotaoNovaTarefa @abrir="formularioAberto = true" />

    <JanelaModal :aberta="formularioAberto" titulo="Nova tarefinha ✨" @fechar="formularioAberto = false">
        <FormularioTarefa @salvar="salvar" />
    </JanelaModal>
</template>

<style scoped>
/* #region Tela da lista */
/* Coluna central com espaço para o botão flutuante */
.tarefas-lista {
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 640px;
    margin: 0 auto;
    padding: calc(24px + env(safe-area-inset-top)) 18px calc(130px + env(safe-area-inset-bottom));
}

.tarefas-lista__itens {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.tarefas-lista__rodape {
    margin: 8px 0 0;
    text-align: center;
    color: var(--texto-suave);
    font-size: 0.85rem;
    font-weight: 700;
}

/* Animações de entrar, sair e reordenar */
.lista-move,
.lista-enter-active,
.lista-leave-active {
    transition: transform 0.4s cubic-bezier(0.34, 1.3, 0.64, 1), opacity 0.3s;
}

.lista-enter-from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
}

.lista-leave-to {
    opacity: 0;
    transform: translateX(40px) scale(0.95);
}

.lista-leave-active {
    position: absolute;
    width: calc(100% - 36px);
    max-width: 604px;
}

@media (min-width: 900px) {
    .tarefas-lista {
        padding-top: 48px;
    }
}
/* #endregion */
</style>
