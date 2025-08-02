document.getElementById('cv-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const area = document.getElementById('area-select').value;
  const resultado = document.getElementById('resultado');

  if (!area) {
    resultado.innerText = 'Por favor, seleccioná un área.';
    return;
  }

  resultado.innerText = `Tu CV será evaluado para el área de ${area.toUpperCase()}. (Funcionalidad futura en desarrollo 🤖)`;
});
