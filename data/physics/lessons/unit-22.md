# Unit 22 — Electronics

## Chapter introduction
Electronics is the study of how electric charge can be controlled to produce useful effects. Unlike a metal wire, whose current is carried mainly by electrons, a semiconductor allows its conductivity to be deliberately changed by temperature or by adding a small amount of impurity. That control makes it possible to build components such as diodes, which guide current in one direction, and rectifiers, which convert alternating current into pulsating direct current.

In this chapter, we begin by examining how electrons and holes carry charge in pure and doped semiconductors. We then see how joining P-type and N-type materials forms a PN junction, and how forward or reverse bias changes its barrier and current. Finally, we use the diode's V-I behaviour to understand half-wave and full-wave rectifiers and calculate their average output voltage and ripple frequency. These ideas connect the microscopic behaviour of charge carriers to the electronic circuits used in everyday devices.

## Learning objectives
- Distinguish intrinsic, n-type and p-type semiconductors.
- Explain the formation and biasing of a PN junction.
- Interpret PN-junction V-I characteristics.
- Calculate average DC voltage and output frequency for half-wave and full-wave rectifiers.

## 22.1.1 Intrinsic and extrinsic semiconductors
A pure semiconductor crystal is intrinsic. Thermal energy creates equal numbers of free electrons and holes. Doping introduces a controlled impurity and creates an extrinsic semiconductor with one majority carrier type.

## 22.1.2 N-type and P-type semiconductors
A pentavalent donor such as phosphorus has five valence electrons and creates n-type material. Electrons are the majority carriers.

A trivalent acceptor such as boron has three valence electrons and creates p-type material. Holes are the majority carriers. Doped material remains electrically neutral overall.

## 22.2 Formation of PN junction
Joining P-type and N-type regions creates diffusion of electrons and holes across the boundary. Recombination leaves fixed negative acceptor ions on the P-side and fixed positive donor ions on the N-side.

The mobile-carrier-depleted region is the depletion region. Its electric field creates a built-in barrier that opposes further diffusion. Diffusion and drift balance at equilibrium.

## 22.2.1 Forward and reverse biasing
In forward bias, P is connected to positive and N to negative. The external field opposes the built-in field, the barrier decreases and the depletion region narrows.

In reverse bias, P is connected to negative and N to positive. The barrier increases, the depletion region widens and only a small minority-carrier leakage current flows before breakdown.

## 22.2.2 V-I characteristics of PN junction
The diode V-I curve is nonlinear. Forward current remains small until the knee region, then rises rapidly. Approximate knee voltages are 0.7 V for silicon and 0.3 V for germanium.

Before breakdown, reverse current is small and nearly constant because it is mainly due to minority carriers.

## 22.3 Half-wave rectifier
Rectification converts AC into pulsating DC. A half-wave rectifier conducts during one half-cycle and blocks the other.

For ideal diodes and sinusoidal input:

- `VDC = Vm/pi`
- `IDC = Im/pi`
- `fout = fin`

## 22.4 Full-wave rectifier
A full-wave rectifier uses both input half-cycles and produces the same load-current direction in both cases.

For ideal diodes and sinusoidal input:

- `VDC = 2Vm/pi`
- `IDC = 2Im/pi`
- `fout = 2fin`

A centre-tapped full-wave rectifier uses two diodes and a centre-tapped transformer. A bridge rectifier uses four diodes and does not require a centre tap.

## Chapter summary
Intrinsic semiconductors have equal electrons and holes. Donor doping makes n-type material and acceptor doping makes p-type material.

PN junction formation creates a depletion region and barrier. Forward bias narrows the depletion region and allows large current after the knee; reverse bias widens it and gives a small leakage current.

Half-wave rectifiers use one half-cycle, while full-wave rectifiers use both and have twice the input ripple frequency.

## Formula sheet
| Quantity | Relationship | Units / use |
| --- | --- | --- |
| Half-wave average voltage | `VDC = Vm/pi` | Ideal diode and sinusoidal input |
| Half-wave average current | `IDC = Im/pi` | Ideal diode and sinusoidal input |
| Half-wave output frequency | `fout = fin` | Pulsating DC ripple frequency |
| Full-wave average voltage | `VDC = 2Vm/pi` | Ideal diodes and sinusoidal input |
| Full-wave average current | `IDC = 2Im/pi` | Ideal diodes and sinusoidal input |
| Full-wave output frequency | `fout = 2fin` | Pulsating DC ripple frequency |

## Common mistakes
- Saying holes move by themselves: hole motion is a vacancy effect.
- Reversing forward-bias connections.
- Confusing reverse leakage with majority-carrier current.
- Using half-wave formulas for a full-wave rectifier.
- Saying a bridge rectifier needs a centre-tapped transformer.

## NED entry-test focus
- Intrinsic carrier concentrations are equal.
- Phosphorus creates n-type silicon; boron creates p-type silicon.
- Negative acceptor ions remain on the P-side and positive donor ions on the N-side.
- Reverse bias widens the depletion region.
- Silicon and germanium approximate knee voltages are 0.7 V and 0.3 V.
- Half-wave output frequency equals input frequency.
- Full-wave output frequency equals twice input frequency.
