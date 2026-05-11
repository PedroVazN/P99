"""Atividade 7 - O "Falso Amigo": Média de Latência.

A média esconde picos. Em sistemas industriais, um pico isolado de latência
pode causar:
  - perda de comando crítico (segurança)
  - acúmulo de fila e timeout em cascata
  - acidente em uma linha de produção

Este script:
  1) Reproduz o exemplo do roteiro (9x 10ms + 1x 2000ms).
  2) Calcula média, mediana, P95, P99 e máximo.
  3) Gera um gráfico mostrando latências por amostra com linhas de média
     e P99 - fica visual a diferença entre o "amigo" (média) e o
     "verdadeiro custo" (P99/máx).
"""

from __future__ import annotations

import csv
import math
import statistics
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

RESULT_DIR = Path(__file__).parent / "resultados"
RESULT_DIR.mkdir(exist_ok=True)

# Lista do enunciado: 9 valores de 10 ms + 1 valor de 2000 ms.
ROTEIRO_EXEMPLO: list[float] = [10.0] * 9 + [2000.0]


def percentil(valores: list[float], p: float) -> float:
    """Percentil pelo método 'nearest-rank' (mesmo usado em SRE/observability).

    p deve estar em 0..100. Ex.: p99 -> p=99.
    """
    if not valores:
        return float("nan")
    ordenados = sorted(valores)
    k = max(1, math.ceil(p / 100 * len(ordenados)))
    return ordenados[k - 1]


def analisar(nome: str, latencias_ms: list[float]) -> dict:
    if not latencias_ms:
        return {"nome": nome, "erro": "lista vazia"}
    return {
        "nome": nome,
        "n": len(latencias_ms),
        "media_ms": round(statistics.mean(latencias_ms), 3),
        "mediana_ms": round(statistics.median(latencias_ms), 3),
        "p95_ms": round(percentil(latencias_ms, 95), 3),
        "p99_ms": round(percentil(latencias_ms, 99), 3),
        "max_ms": round(max(latencias_ms), 3),
        "min_ms": round(min(latencias_ms), 3),
    }


def imprimir(resumo: dict) -> None:
    print(f"\n=== {resumo['nome']} ===")
    print(f"  N amostras   : {resumo['n']}")
    print(f"  Média        : {resumo['media_ms']} ms     <- o 'falso amigo'")
    print(f"  Mediana (p50): {resumo['mediana_ms']} ms")
    print(f"  P95          : {resumo['p95_ms']} ms")
    print(f"  P99          : {resumo['p99_ms']} ms       <- o que realmente importa")
    print(f"  Máximo       : {resumo['max_ms']} ms       <- o 'acidente'")


def gerar_grafico(nome: str, latencias_ms: list[float], resumo: dict, arquivo: Path) -> None:
    fig, ax = plt.subplots(figsize=(10, 5))
    ax.plot(range(1, len(latencias_ms) + 1), latencias_ms, "o-",
            color="#444", markersize=6, linewidth=1, label="Latência por amostra")

    ax.axhline(resumo["media_ms"], color="#5cb85c", linestyle="--",
               label=f"Média = {resumo['media_ms']} ms")
    ax.axhline(resumo["p99_ms"], color="#d9534f", linestyle="--",
               label=f"P99 = {resumo['p99_ms']} ms")
    ax.axhline(resumo["max_ms"], color="#8b0000", linestyle=":",
               label=f"Máx = {resumo['max_ms']} ms")

    ax.set_title(f"Atividade 7 - {nome}\n(a média sozinha NÃO mostra o pico)",
                 fontsize=12, fontweight="bold")
    ax.set_xlabel("Amostra #")
    ax.set_ylabel("Latência (ms)")
    ax.grid(True, alpha=0.3)
    ax.legend()
    fig.tight_layout()
    fig.savefig(arquivo, dpi=120)
    plt.close(fig)
    print(f"Gráfico salvo: {arquivo}")


def main() -> int:
    print("Atividade 7 - O 'Falso Amigo': média de latência\n")

    resumo = analisar(
        "Exemplo do roteiro (9x 10ms + 1x 2000ms)",
        ROTEIRO_EXEMPLO,
    )
    imprimir(resumo)
    print(
        f"\n  >> A média ({resumo['media_ms']} ms) parece OK,"
        f" mas houve UM evento de {resumo['max_ms']} ms.\n"
        f"  >> Se esse evento for um comando 'parar máquina', o sistema falhou."
    )

    gerar_grafico(
        "Exemplo do roteiro",
        ROTEIRO_EXEMPLO,
        resumo,
        RESULT_DIR / "exemplo_roteiro.png",
    )

    csv_out = RESULT_DIR / "resumo_percentis.csv"
    with csv_out.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow([
            "cenario", "n", "media_ms", "mediana_ms",
            "p95_ms", "p99_ms", "max_ms",
        ])
        w.writerow([
            resumo["nome"], resumo["n"], resumo["media_ms"],
            resumo["mediana_ms"], resumo["p95_ms"],
            resumo["p99_ms"], resumo["max_ms"],
        ])
    print(f"\nResumo CSV: {csv_out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
