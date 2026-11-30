export const obtenerPuntosUsuario = async () => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { puntos: 1240, nivel: 2 };
  } catch (error) {
    console.error("Error:", error);
    throw new Error("No se pudieron cargar los puntos.");
  }
};