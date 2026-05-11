# Atividade 7 — O "Falso Amigo": Média de Latência

## Situação real
O gestor pergunta: "A rede está boa?". O desenvolvedor responde: "A média está em 20 ms".
Tudo parece estar bem… até a próxima auditoria mostrar que **uma única requisição** levou **5 segundos** — e justo essa era o comando de "parar máquina".

## Objetivo
Mostrar, na prática, que **a média mente**. O que importa em sistemas industriais (e em SRE em geral) são **os percentis P95 / P99 / máximo**.

## Conceito

| Métrica | O que mede | Comentário |
|---|---|---|
| **Média** | Tendência central | Engana gestores; some sob o efeito de muitos valores baixos |
| **Mediana (P50)** | Valor central | Robusta a outliers, mas ainda esconde picos |
| **P95** | 95% das amostras são menores que esse valor | Mostra a "cauda" próxima |
| **P99** | 99% são menores; só 1% é pior | **O que define a experiência ruim** |
| **Máximo** | O pior caso visto | O potencial "acidente" |

## Instalação

```powershell
py -m pip install -r ..\requirements.txt
```

> Única dependência: **matplotlib**. O resto (`statistics`, `csv`, `math`) é biblioteca padrão do Python.

## Como rodar

```powershell
py falso_amigo.py
```

O script:
1. Cria a lista do enunciado: **9 valores de 10 ms + 1 valor de 2000 ms**.
2. Calcula média, mediana, P95, P99 e máximo.
3. Gera o gráfico `resultados/exemplo_roteiro.png` com:
   - cada amostra como ponto,
   - linha verde para a média (o "falso amigo"),
   - linha vermelha para o P99,
   - linha vinho para o máximo.
4. Salva `resultados/resumo_percentis.csv` com a tabela final.

## Resultado real da execução

```
N amostras   : 10
Média        : 209.0 ms     <- o 'falso amigo'
Mediana (p50): 10.0  ms     <- 50% das amostras
P95          : 2000.0 ms    <- com N pequeno, já captura o pico
P99          : 2000.0 ms    <- o que realmente importa
Máximo       : 2000.0 ms    <- o 'acidente'
```

> Observação: com apenas 10 amostras, P95 e P99 acabam coincidindo com o máximo (regra "nearest-rank"). Em uma bateria real de 1000 mensagens, a mediana e o P95 ficariam baixos e **só o P99 e o máximo** mostrariam o pico — é exatamente esse o ponto: **observar a média esconde 1% das mensagens**, e esse 1% pode ser o pior 1%.

## Análise sugerida (para o relatório / vídeo)
1. A média de **209 ms** parece OK, mas o **P99 / Máximo é 2000 ms** — quase **10× maior**. A média achatou o pico.
2. Por que a média é "perigosa" em chão de fábrica?
3. Que SLA você proporia para a fábrica?
   - "P99 de latência ≤ 200 ms" é muito mais útil que "média ≤ 50 ms".
4. Que ação tomar quando o P99 estourar?
   - Alertar a operação, isolar o sensor, ativar QoS mais alto no MQTT, etc.

## Dica para o vídeo
Mostre o gráfico no monitor e fale a frase de impacto:

> "A média diz que a rede está saudável. O P99 mostra que uma vez a cada 100 mensagens **a fábrica para**."
