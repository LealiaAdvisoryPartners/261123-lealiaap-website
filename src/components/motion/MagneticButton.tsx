import type { ReactNode } from "react";

/**
 * Antigo efeito "magnético" (o botão seguia o rato). Retirado no design "sharp": um site de
 * assessoria não precisa de botões que se mexem. Fica como invólucro neutro para não partir quem o usa.
 */
export const Magnetic = ({ children }: { children: ReactNode }) => <>{children}</>;
