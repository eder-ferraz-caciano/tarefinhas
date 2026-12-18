import { ref } from 'vue'
import { preferePoucoMovimento } from './movimento'

// #region Partículas de celebração

/** Uma partícula voando pela tela */
export interface Particula {
    id: number
    x: number
    y: number
    dx: number
    dy: number
    giro: number
    simbolo: string
    tamanho: number
    atraso: number
}

export const particulas = ref<Particula[]>([])
let proximoId = 0

const CORACOES = ['💖', '💗', '💕', '🌸', '✨', '🩷', '💜']
const CONFETE = ['🌸', '✨', '💖', '🎀', '🌷', '⭐', '💜', '🩵']

// Solta partículas a partir de um ponto da tela
export function celebrar(x: number, y: number, tipo: 'coracoes' | 'confete' = 'confete'): void {
    if (preferePoucoMovimento()) return
    const simbolos = tipo === 'coracoes' ? CORACOES : CONFETE
    const quantidade = tipo === 'coracoes' ? 10 : 18
    const novas: Particula[] = Array.from({ length: quantidade }, (_, i) => {
        const angulo = (Math.PI * 2 * i) / quantidade + Math.random() * 0.5
        const forca = (tipo === 'coracoes' ? 60 : 90) + Math.random() * 70
        return {
            id: proximoId++,
            x,
            y,
            dx: Math.cos(angulo) * forca,
            dy: Math.sin(angulo) * forca - 40,
            giro: (Math.random() - 0.5) * 120,
            simbolo: simbolos[Math.floor(Math.random() * simbolos.length)],
            tamanho: 14 + Math.random() * 12,
            atraso: Math.random() * 80,
        }
    })
    particulas.value = [...particulas.value, ...novas]
    const ids = new Set(novas.map((p) => p.id))
    setTimeout(() => {
        particulas.value = particulas.value.filter((p) => !ids.has(p.id))
    }, 1300)
}

// Centro de um elemento, para mirar a celebração
export function centroDe(el: Element | null): { x: number; y: number } {
    if (!el) return { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const r = el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

// #endregion
