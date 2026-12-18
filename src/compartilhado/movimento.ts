// #region Movimento reduzido

// Diz se a pessoa pediu menos animação no sistema
export function preferePoucoMovimento(): boolean {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

// #endregion
