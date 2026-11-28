/** Curvas e durações compartilhadas (espelham as variáveis CSS do design system). */
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inout: [0.76, 0, 0.24, 1] as const,
  slab: [0.83, 0, 0.17, 1] as const,
};

export const dur = { fast: 0.18, base: 0.42, slow: 0.9, reveal: 1.4 };
