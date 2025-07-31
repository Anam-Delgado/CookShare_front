
// Devuelve el tiempo transcurrido desde una fecha MySQL (YYYY-MM-DD HH:mm:ss)
export function tiempoTranscurrido(fechaMysql) {
  const fecha = new Date(fechaMysql.replace(' ', 'T'));
  const ahora = new Date();
  const diffMs = ahora - fecha;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) {
    return diffMin + ' m';
  }
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) {
    return diffH + ' h';
  }
  const diffD = Math.floor(diffH / 24);
  return diffD + ' d';
}




