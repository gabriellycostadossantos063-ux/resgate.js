function lerSensor(nome) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(Math.random()), 1000);
  });
}
 
async function lerSensores() {
  const sensores = ['acelerômetro', 'giroscópio', 'proximidade'];
 
  for (const nome of sensores) {
    const valor = await lerSensor(nome); // em sequência: espera um terminar antes do próximo
    console.log(`${nome}: ${valor}`);
  }
}
 
lerSensores();