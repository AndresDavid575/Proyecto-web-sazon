import { useState, useEffect } from 'react';
import { obtenerPuntosUsuario } from '../services/fidelizacionService';

export const usePuntosUsuario = () => {
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const respuesta = await obtenerPuntosUsuario();
                setDatos(respuesta);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };
        cargarDatos();
    }, []);

    return { datos, cargando, error };
};