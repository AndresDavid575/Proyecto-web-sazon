import React from 'react';
import { usePuntosUsuario } from './hooks/usePuntosUsuario';
import { PuntosCard } from './components/PuntosCard';

export const FidelizacionTest = () => {
    const { datos, cargando, error } = usePuntosUsuario();
    return (
        <div style={{ padding: '40px' }}>
            <PuntosCard datos={datos} cargando={cargando} error={error} />
        </div>
    );
};