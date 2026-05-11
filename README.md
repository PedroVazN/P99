# P99 — O "Falso Amigo" da Latência

Projeto do **Lab 2 — Conectividade e Performance** (Atividade 7).
Demonstra por que a **média de latência** é uma métrica insuficiente em sistemas industriais e por que o **P99** deve ser a métrica principal.

**Solução desenvolvida por Pedro Vaz e Natha Ferreira.**

---

## Cenário

> O gestor pergunta: "A rede está boa?".
> O desenvolvedor responde: "A média está em 20 ms".

Tudo parece saudável. Até a auditoria mostrar que **uma requisição em 100 levou 2 segundos** — e justo essa era o comando crítico de "parar máquina".

## O que este projeto entrega

| Item | Caminho |
|---|---|
| Script Python que demonstra o problema | `atividade7_falso_amigo/falso_amigo.py` |
| Gráfico gerado (PNG) | `atividade7_falso_amigo/resultados/exemplo_roteiro.png` |
| CSV com média, mediana, P95, P99, máximo | `atividade7_falso_amigo/resultados/resumo_percentis.csv` |
| Página web institucional (SENAI · branco/vermelho) | `apresentacao/index.html` |

## Estrutura

```
.
├── apresentacao/                    # site institucional SENAI · Sentinela P99
│   ├── index.html
│   ├── style.css
│   └── script.js
├── atividade7_falso_amigo/          # parte técnica (Python)
│   ├── falso_amigo.py
│   ├── README.md
│   └── resultados/
│       ├── exemplo_roteiro.png
│       └── resumo_percentis.csv
├── requirements.txt
└── README.md  (este arquivo)
```

## Como rodar o experimento

```powershell
py -m pip install -r requirements.txt
py atividade7_falso_amigo\falso_amigo.py
```

Saída esperada:

```
N amostras   : 10
Média        : 209.0 ms     <- o 'falso amigo'
Mediana (p50): 10.0 ms
P95          : 2000.0 ms
P99          : 2000.0 ms    <- o que realmente importa
Máximo       : 2000.0 ms    <- o 'acidente'
```

## Como ver a apresentação

Duplo clique em `apresentacao/index.html` ou:

```powershell
start apresentacao\index.html
```

A página é uma landing page institucional no estilo SENAI (branco e vermelho), apresentando a solução **Sentinela P99** como produto.

## Conclusão

1. **Substituir o SLA**: monitorar **P99 ≤ 200 ms**, não "média ≤ 50 ms".
2. **Instrumentar histogramas**: armazenar a distribuição, não só a média.
3. **Elevar o QoS** em MQTT para comandos críticos (QoS 1 ou 2).

> "A média diz que a rede está saudável. O P99 mostra que, uma vez a cada 100 mensagens, a fábrica para."

---

© 2026 · Pedro Vaz · Natha Ferreira · Lab 2 — Conectividade e Performance
