const inputsDiv = document.getElementById('inputs');
const opcao = document.getElementById('opcao');
const convSelect = document.getElementById('convensao');
const resultado = document.getElementById('resultado');
const btnCalcular = document.getElementById('calculFar');

// Elementos da visualização do triângulo
const spanOposto = document.getElementById('valor-oposto');
const spanAdjacente = document.getElementById('valor-adjacente');
const spanAngulo = document.getElementById('valor-angulo');
const spanHipotenusa = document.getElementById('valor-hipotenusa');
// -------------------------------------------------------------

// Função para atualizar os valores na imagem do triângulo
function atualizarVisualizacao() {
    const anguloInput = document.getElementById('angulo');
    const alturaInput = document.getElementById('altura');
    const distanciaInput = document.getElementById('distancia');
    const tipoCalculo = opcao.value;
    
    // Reseta a visibilidade
    if(spanOposto) spanOposto.style.display = 'block';
    if(spanAdjacente) spanAdjacente.style.display = 'block';
    if(spanAngulo) spanAngulo.style.display = 'block';
    if(spanHipotenusa) spanHipotenusa.style.display = 'block';

    
    // Altura (Oposto)
    if (spanOposto) {
        const valor = alturaInput ? alturaInput.value.trim() : '';
        spanOposto.textContent = valor ? valor + ' m' : '?';
        if (tipoCalculo === 'altura') spanOposto.style.display = 'none'; 
    }

    // Distância (Adjacente)
    if (spanAdjacente) {
        const valor = distanciaInput ? distanciaInput.value.trim() : '';
        spanAdjacente.textContent = valor ? valor + ' m' : '?';
        if (tipoCalculo === 'distancia') spanAdjacente.style.display = 'none'; 
    }

    // Ângulo
    if (spanAngulo) {
        const valor = anguloInput ? anguloInput.value.trim() : '';
        spanAngulo.textContent = valor ? valor + '°' : '?';
        // Oculta se for o valor a ser calculado OU se os inputs não forem o ângulo
        if (tipoCalculo === 'angulo') spanAngulo.style.display = 'none';
        else if (tipoCalculo !== 'angulo' && anguloInput == null) spanAngulo.style.display = 'none';
    }

    // Hipotenusa
    if (spanHipotenusa) {
        spanHipotenusa.textContent = '?'; 
        if (tipoCalculo !== 'hipotenusa') spanHipotenusa.style.display = 'none';
    }
}


// Função para atualizar os campos de input de acordo com o tipo escolhido
function atualizarCampos() {
    const tipo = opcao.value;
    let campos = '';

    if (tipo === 'altura') {
        campos = `
          <input type="number" id="angulo" placeholder="Ângulo (em graus)" step="any">
          <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    } else if (tipo === 'distancia') {
        campos = `
          <input type="number" id="angulo" placeholder="Ângulo (em graus)" step="any">
          <input type="number" id="altura" placeholder="Altura (m)" step="any">
        `;
    } else if (tipo === 'angulo') {
        campos = `
          <input type="number" id="altura" placeholder="Altura (m)" step="any">
          <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    } else if (tipo === 'hipotenusa') {
        campos = `
          <input type="number" id="altura" placeholder="Altura (m)" step="any">
          <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    }

    inputsDiv.innerHTML = campos;
    resultado.innerHTML = '';
    
    // Adicionar event listeners aos inputs recém-criados
    const novosInputs = inputsDiv.querySelectorAll('input');
    
    novosInputs.forEach(input => {
        input.addEventListener('input', atualizarVisualizacao);
    });

    // Garante que a visualização seja atualizada ao mudar os campos
    atualizarVisualizacao();
}

// Função para calcular de acordo com a escolha do usuário
function calcular() {
    const tipo = opcao.value;
    const conv = convSelect.value;
    let res = 0;

    const angulo = parseFloat(document.getElementById('angulo')?.value);
    const altura = parseFloat(document.getElementById('altura')?.value);
    const distancia = parseFloat(document.getElementById('distancia')?.value);
    
    let valorCalculado = '';

    // Verifica se todos os campos necessários estão preenchidos
    if ((tipo === 'altura' && (isNaN(angulo) || isNaN(distancia))) ||
        (tipo === 'distancia' && (isNaN(angulo) || isNaN(altura))) ||
        (tipo === 'angulo' && (isNaN(altura) || isNaN(distancia))) ||
        (tipo === 'hipotenusa' && (isNaN(altura) || isNaN(distancia)))) {
        
        resultado.innerHTML = 'Preencha todos os campos!';
        
        // Limpar o valor calculado na visualização se houver erro
        if(tipo === 'altura') spanOposto.textContent = '?';
        if(tipo === 'distancia') spanAdjacente.textContent = '?';
        if(tipo === 'angulo') spanAngulo.textContent = '?';
        if(tipo === 'hipotenusa') spanHipotenusa.textContent = '?';
        
        return;
    }

    // Lógica de Cálculos

    // -----------------------------------------------------
    // CASO 1: Calcular ALTURA (Dependente da Conversão)
    // -----------------------------------------------------
    if (tipo === 'altura') {
        if (conv === 'codigo') {
            res = distancia * Math.tan(angulo * Math.PI / 180);
        } else { 
            res = distancia / Math.tan(angulo * Math.PI / 180);
        }
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Altura = ${valorCalculado} m`;
        spanOposto.textContent = valorCalculado + ' m';
        spanOposto.style.display = 'block'; 
        
    } 
    // -----------------------------------------------------
    // CASO 2: Calcular DISTÂNCIA (Dependente da Conversão)
    // -----------------------------------------------------
    else if (tipo === 'distancia') {
        if (conv === 'codigo') {
            res = altura / Math.tan(angulo * Math.PI / 180);
        } else { 
            res = altura * Math.tan(angulo * Math.PI / 180);
        }
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Distância = ${valorCalculado} m`;
        spanAdjacente.textContent = valorCalculado + ' m';
        spanAdjacente.style.display = 'block'; 
        
    } 
    // -----------------------------------------------------
    // CASO 3: Calcular ÂNGULO (FIXADO: Oposto à Altura)
    // -----------------------------------------------------
    else if (tipo === 'angulo') {
        // CORREÇÃO: IGNORA a conversão e sempre calcula o ângulo oposto à Altura.
        res = Math.atan(altura / distancia) * (180 / Math.PI); 
        
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Ângulo = ${valorCalculado}°`;
        
        spanAngulo.textContent = valorCalculado + '°';
        spanAngulo.style.display = 'block'; 
    } 
    // -----------------------------------------------------
    // CASO 4: Calcular HIPOTENUSA (Fórmula de Pitágoras)
    // -----------------------------------------------------
    else if (tipo === 'hipotenusa') {
        
        res = Math.sqrt(altura * altura + distancia * distancia);
        
        valorCalculado = res.toFixed(2);
        resultado.innerHTML = `Hipotenusa = ${valorCalculado} m`;
        
        spanHipotenusa.textContent = valorCalculado + ' m';
        spanHipotenusa.style.display = 'block';
        
        spanOposto.style.display = 'block';
        spanAdjacente.style.display = 'block';
    }
}

// Eventos
opcao.addEventListener('change', atualizarCampos);
convSelect.addEventListener('change', atualizarCampos);
btnCalcular.addEventListener('click', calcular);

// Inicializa campos
atualizarCampos();