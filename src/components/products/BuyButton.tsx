'use client';

import { useState } from 'react';

/**
 * El laboratorio no incluye carrito ni pasarela de pago: el botón informa
 * de forma honesta en lugar de simular una compra.
 */
export default function BuyButton({ productName }: { productName: string }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="flex flex-col items-start gap-3">
      <button type="button" onClick={() => setClicked(true)} className="btn-primary px-8 py-3 text-[15px]">
        Comprar Ahora
      </button>
      {clicked && (
        <p role="status" className="text-sm text-platino">
          Gracias por tu interés en {productName}. La compra en línea estará disponible próximamente.
        </p>
      )}
    </div>
  );
}
