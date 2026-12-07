"""Geração dos estímulos da IEC 61672-3:2013 com o DS360.

Use níveis, tempos e limites aprovados para a bancada. O CSV registra o
estímulo. A configuração e a avaliação do sonômetro ficam fora deste roteiro.
"""
from __future__ import annotations

import csv
from datetime import datetime, timezone
from math import isfinite
from pathlib import Path
import time
from typing import Iterable

from ds360_sine import Ds360, validate_vpp

def _record(clause: str, frequency_hz: float, amplitude_vpp: float,
            termination: str, duration_seconds: float, *,
            cycles: int | float | None = None, polarity: str = "", group: str = "") -> None:
    path = Path("estimulos_ds360.csv")
    row = {
        "utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "clausula": clause, "frequencia_hz": frequency_hz,
        "amplitude_comandada_vpp": amplitude_vpp, "terminacao": termination,
        "duracao_s": duration_seconds, "ciclos": cycles, "polaridade_pedida": polarity,
        "grupo": group,
    }
    with path.open("a", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=list(row))
        if file.tell() == 0:
            writer.writeheader()
        writer.writerow(row)


def _sine_point(generator: Ds360, clause: str, frequency_hz: float,
                amplitude_vpp: float, termination: str, *,
                duration_seconds: float | None = None, group: str = "") -> None:
    generator.configure_sine(frequency_hz, amplitude_vpp, termination)
    print("Parâmetros consultados:", generator.configure_readbacks())
    try:
        generator.output_on_after_confirmation()
        start = time.monotonic()
        if duration_seconds is None:
            input("Sinal ativo. Pressione Enter para desabilitar a saída: ")
        else:
            print(f"Sinal ativo durante {duration_seconds:g} s. Ctrl+C cancela.")
            time.sleep(duration_seconds)
        elapsed = time.monotonic() - start
    finally:
        generator.output_off()
    _record(clause, frequency_hz, amplitude_vpp, termination, elapsed, group=group)


def _burst_point(generator: Ds360, clause: str, frequency_hz: float,
                 amplitude_vpp: float, cycles: int | float, termination: str,
                 polarity: str = "positiva (+)", group: str = "") -> None:
    print(f"Confira a ligação física da saída {polarity} antes de habilitar.")
    generator.configure_tone_burst(frequency_hz, amplitude_vpp, cycles, termination)
    print("Parâmetros consultados:", generator.configure_readbacks())
    duration = cycles / frequency_hz
    try:
        generator.output_on_after_confirmation()
        generator.trigger_single_burst()
        # Mantenha a saída disponível até o fim do evento único.
        time.sleep(duration)
    finally:
        generator.output_off()
    _record(clause, frequency_hz, amplitude_vpp, termination, duration,
            cycles=cycles, polarity=polarity, group=group)


def run_clause_13(resource: str, vpp_by_hz: dict[int, float], termination: str,
                  duration_seconds: float = 10) -> None:
    if not isfinite(duration_seconds) or duration_seconds <= 0:
        raise ValueError("Informe uma janela de emissão positiva e finita.")
    if not vpp_by_hz:
        raise ValueError("Informe pelo menos um ponto frequência–Vpp do roteiro aprovado.")
    levels = {
        frequency: validate_vpp(level, termination)
        for frequency, level in vpp_by_hz.items()
    }
    with Ds360.connect(resource) as generator:
        for frequency, level in levels.items():
            _sine_point(generator, "13", frequency, level, termination,
                        duration_seconds=duration_seconds)


def run_clause_14(resource: str, amplitude_vpp: float, termination: str) -> None:
    with Ds360.connect(resource) as generator:
        _sine_point(generator, "14", 1000, amplitude_vpp, termination)


def run_clause_15(resource: str, amplitude_vpp: float, termination: str,
                  duration_minutes: int = 30) -> None:
    if not 25 <= duration_minutes <= 35:
        raise ValueError("A exposição da cláusula 15 deve durar de 25 a 35 minutos.")
    with Ds360.connect(resource) as generator:
        _sine_point(generator, "15", 1000, amplitude_vpp, termination,
                    duration_seconds=duration_minutes * 60)


def _validated_levels(levels_vpp: Iterable[float], termination: str) -> list[float]:
    levels = [validate_vpp(level, termination) for level in levels_vpp]
    if not levels:
        raise ValueError("Informe pelo menos um nível Vpp aprovado.")
    return levels


def run_clause_16(resource: str, termination: str, levels_vpp: Iterable[float]) -> None:
    levels = _validated_levels(levels_vpp, termination)
    with Ds360.connect(resource) as generator:
        for level in levels:
            _sine_point(generator, "16", 8000, level, termination)
            if input("Continuar para o próximo nível? [s/N] ").strip().lower() != "s":
                break


def run_clause_17(resource: str, termination: str,
                  levels_by_group: dict[str, Iterable[float]]) -> None:
    if not levels_by_group:
        raise ValueError("Informe grupos com as listas de tensões aprovadas.")
    groups = {
        group: _validated_levels(levels, termination)
        for group, levels in levels_by_group.items()
    }
    with Ds360.connect(resource) as generator:
        for group, levels in groups.items():
            for level in levels:
                _sine_point(generator, "17", 1000, level, termination, group=group)


def run_clause_18(resource: str, upper_boundary_vpp_4khz: float, termination: str,
                  burst_cycles: Iterable[int] = (800, 8, 1)) -> None:
    counts = tuple(burst_cycles)
    if not counts or any(cycles not in (800, 8, 1) for cycles in counts):
        raise ValueError("Escolha 800, 8 ou 1 ciclo, conforme o roteiro aprovado.")
    level = validate_vpp(upper_boundary_vpp_4khz * 10 ** (-3 / 20), termination)
    with Ds360.connect(resource) as generator:
        for cycles in counts:
            _burst_point(generator, "18", 4000, level, cycles, termination)


def run_clause_19(resource: str, peak_upper_boundary_vpp: float, termination: str) -> None:
    level = validate_vpp(peak_upper_boundary_vpp * 10 ** (-8 / 20), termination)
    with Ds360.connect(resource) as generator:
        for frequency, cycles, polarity in (
            (8000, 1, "positiva (+)"),
            (500, 0.5, "positiva (+)"),
            (500, 0.5, "negativa (-)"),
        ):
            _burst_point(generator, "19", frequency, level, cycles, termination, polarity)


def run_clause_20(resource: str, upper_boundary_vpp: float, termination: str,
                  *, max_pulse_vpp: float) -> None:
    ceiling = validate_vpp(max_pulse_vpp, termination)
    start_level = validate_vpp(upper_boundary_vpp * 10 ** (-1 / 20), termination)
    if start_level > ceiling:
        raise ValueError("O nível inicial excede o teto aprovado da sequência.")
    with Ds360.connect(resource) as generator:
        _sine_point(generator, "20", 4000, start_level, termination, group="continua")
        for polarity in ("positiva (+)", "negativa (-)"):
            step = 0
            while (level := start_level * 10 ** (step / 200)) <= ceiling:
                _burst_point(generator, "20", 4000, level, 0.5, termination, polarity)
                if input("Gerar o próximo pulso desta polaridade? [s/N] ").strip().lower() != "s":
                    break
                step += 1


def run_clause_21(resource: str, upper_boundary_vpp: float, termination: str) -> None:
    level = validate_vpp(upper_boundary_vpp * 10 ** (-1 / 20), termination)
    with Ds360.connect(resource) as generator:
        _sine_point(generator, "21", 1000, level, termination, duration_seconds=300)
