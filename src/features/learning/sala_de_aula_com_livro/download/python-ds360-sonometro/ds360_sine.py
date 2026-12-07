"""Controle conservador do SRS DS360 via VISA/GPIB.

Comandos ASCII do equipamento (não SCPI genérico). Configure amplitude em Vpp:
no DS360, o sufixo remoto VP representa volts pico a pico.
"""

from __future__ import annotations

from dataclasses import dataclass
from math import isfinite
import re
from typing import Any

import pyvisa

TERMINATIONS = {"50": 0, "150": 1, "600": 2, "Hi-Z": 3}
OUTPUT_MODES = {"unbalanced": 0, "balanced": 1}
VPP_LIMITS = {
    "unbalanced": {"50": (5e-6, 14.4), "600": (5e-6, 20), "Hi-Z": (10e-6, 40)},
    "balanced": {"50": (10e-6, 28.8), "150": (10e-6, 28.8),
                 "600": (10e-6, 40), "Hi-Z": (20e-6, 80)},
}


def validate_vpp(amplitude_vpp: float, termination: str,
                 output_mode: str = "unbalanced") -> float:
    if output_mode not in VPP_LIMITS:
        raise ValueError(f"Modo inválido: escolha uma entre {tuple(OUTPUT_MODES)}")
    if termination not in VPP_LIMITS[output_mode]:
        raise ValueError(f"Terminação inválida para {output_mode}: {tuple(VPP_LIMITS[output_mode])}")
    lower, upper = VPP_LIMITS[output_mode][termination]
    if not isfinite(amplitude_vpp) or not lower <= amplitude_vpp <= upper:
        raise ValueError(f"A amplitude deve ficar entre {lower:g} e {upper:g} Vpp "
                         f"para {output_mode} com {termination}.")
    return amplitude_vpp


def parse_vpp(text: str, termination: str, output_mode: str = "unbalanced") -> float:
    number = text.strip()
    if not re.fullmatch(r"(?:[0-9]+(?:[.,][0-9]+)?|[.,][0-9]+)(?:[eE][+-]?[0-9]+)?", number):
        raise ValueError("Informe um valor Vpp com vírgula ou ponto decimal, sem unidade ou separador de milhar.")
    return validate_vpp(float(number.replace(",", ".")), termination, output_mode)


def parse_vpp_list(text: str, termination: str, output_mode: str = "unbalanced") -> list[float]:
    """Lê uma lista separada por ponto e vírgula, aceitando vírgula decimal."""
    return [parse_vpp(item, termination, output_mode) for item in text.split(";")]


@dataclass
class Ds360:
    resource: Any
    manager: Any

    @classmethod
    def connect(cls, resource_name: str) -> "Ds360":
        manager = pyvisa.ResourceManager()
        try:
            resource = manager.open_resource(resource_name)
        except BaseException:
            manager.close()
            raise
        generator = cls(resource=resource, manager=manager)
        try:
            resource.timeout = 5000
            # Confira terminações contra a interface e o manual do equipamento.
            resource.write_termination = "\n"
            resource.read_termination = "\n"
            generator.write("OUTD0")  # Os comandos OUTE e OUTM são analógicos.
            generator.output_off()
            generator._verify_output_off()
            return generator
        except BaseException:
            generator.close()
            raise

    def write(self, command: str) -> None:
        self.resource.write(command)

    def query(self, command: str) -> str:
        return str(self.resource.query(command)).strip()

    def output_off(self) -> None:
        self.write("OUTE0")

    def _verify_output_off(self) -> None:
        if self.query("OUTE?") != "0":
            raise RuntimeError("O DS360 não confirmou a saída desligada. Confira o painel.")

    def _configure_common(self, frequency_hz: float, amplitude_vpp: float,
                          termination: str, output_mode: str) -> None:
        self.output_off()
        self._verify_output_off()
        if not 0.01 <= frequency_hz <= 200_000:
            raise ValueError("O DS360 aceita frequência senoidal de 0,01 Hz a 200 kHz.")
        validate_vpp(amplitude_vpp, termination, output_mode)
        self.write("MENA0")
        self.write(f"OUTM{OUTPUT_MODES[output_mode]}")
        self.write(f"TERM{TERMINATIONS[termination]}")
        self.write("FUNC0")  # seno
        self.write(f"FREQ{frequency_hz:.9g}")
        if output_mode == "unbalanced":
            self.write("OFFS0")
        self.write(f"AMPL{amplitude_vpp:.9g}VP")  # VP = Vpp

    def configure_sine(self, frequency_hz: float, amplitude_vpp: float,
                       termination: str, output_mode: str = "unbalanced") -> None:
        """Configura seno e deixa a saída desabilitada."""
        self._configure_common(frequency_hz, amplitude_vpp, termination, output_mode)

    def configure_tone_burst(self, frequency_hz: float, amplitude_vpp: float,
                             on_cycles: int | float, termination: str,
                             output_mode: str = "unbalanced", depth_db: float | None = None) -> None:
        """Prepara burst senoidal single sem habilitar nem disparar a saída.

        on_cycles=.5 configura o burst especial de meio ciclo do DS360. A
        polaridade depende da saída física positiva ou negativa conectada.
        """
        if on_cycles != 0.5 and (not 1 <= on_cycles <= 65534 or int(on_cycles) != on_cycles):
            raise ValueError("Burst: use .5 ciclo ou uma contagem inteira de 1 a 65534.")
        if depth_db is not None and not -60 <= depth_db <= 0:
            raise ValueError("DPTH em dB deve ficar entre 0 e -60 dB.")
        self._configure_common(frequency_hz, amplitude_vpp, termination, output_mode)
        cycles_text = ".5" if on_cycles == 0.5 else str(int(on_cycles))
        rate_cycles = 1 if on_cycles == 0.5 else int(on_cycles) + 1
        self.write("MTYP2")
        self.write("TSRC2")
        # Reduza BCNT antes de diminuir RCNT: o DS360 verifica a configuração anterior.
        self.write("BCNT.5")
        self.write(f"RCNT{rate_cycles}")
        self.write(f"BCNT{cycles_text}")
        self.write("DPTH0PR" if depth_db is None else f"DPTH{depth_db:g}DB")
        self.write("MENA1")

    def output_on_after_confirmation(self) -> None:
        phrase = "EU CONFIRMEI A BANCADA"
        print("Confira no DS360: modo, Vpp, terminação, cabo, adaptador e saída física.")
        response = input(f"Digite exatamente '{phrase}' para habilitar a saída: ")
        if response.strip() != phrase:
            raise RuntimeError("Sem confirmação; a saída continua desligada.")
        self._verify_output_off()
        try:
            self.write("OUTE1")
        except BaseException:
            self.output_off()
            raise

    def trigger_single_burst(self) -> None:
        if self.query("TSRC?") != "2":
            raise RuntimeError("O trigger *TRG exige TSRC=2 (SINGLE).")
        self.write("*TRG")

    def configure_readbacks(self) -> dict[str, str]:
        return {
            "frequency_hz": self.query("FREQ?"),
            "amplitude_vpp": self.query("AMPL?VP"),
            "termination": self.query("TERM?"),
            "output_mode": self.query("OUTM?"),
            "output_enabled": self.query("OUTE?"),
        }

    def close(self) -> None:
        try:
            self.output_off()
            self._verify_output_off()
            self.write("MENA0")
        finally:
            try:
                self.resource.close()
            finally:
                self.manager.close()

    def __enter__(self) -> "Ds360":
        return self

    def __exit__(self, exc_type: object, exc: object, traceback: object) -> None:
        self.close()
