# Unit 20 — A.C. Circuit

## Chapter introduction
An alternating-current (AC) source repeatedly reverses the direction of charge flow. The electricity delivered to homes is AC because generators produce it efficiently and transformers can change its voltage for transmission. To understand an AC circuit, track not only how large its current and voltage are, but also *when* each reaches its peaks. That timing difference (phase) explains why a capacitor, an inductor and a resistor behave differently even when connected to the same supply.

## Learning objectives
- Read a sinusoidal voltage/current graph and relate period, frequency, angular frequency, peak value and rms value.
- Use phasors to describe phase lead and lag in resistors, capacitors and inductors.
- Calculate reactance, impedance, current, phase angle and average power in series and parallel circuits.
- Explain series and parallel resonance, power transfer and the AC applications in the textbook.

## 20.1 Alternating current
Direct current keeps one direction. In AC, the current changes direction periodically; a generator with a rotating coil naturally produces a near-sinusoidal signal. The voltage and current vary with time, so both their size and timing matter.

## 20.1.1 AC terminologies
One complete repetition is a **cycle**. The period `T` is its duration in seconds (s); frequency `f` is cycles per second in hertz (Hz), so `f = 1/T`. Angular frequency is `ω = 2πf` in radians per second (rad s⁻¹). The peak value is the greatest magnitude; the instantaneous value is the value at a particular time. The average of a complete sine wave is zero because its positive and negative halves cancel.

The **rms value** is the equivalent steady DC value that would heat a resistor at the same average rate: `Vᵣₘₛ = V₀/√2` and `Iᵣₘₛ = I₀/√2` (about 0.707 of peak). Household supply ratings and ordinary AC power calculations usually use rms values.

## 20.1.2 Alternating current and voltage equation
For a sinusoid with zero phase, `v(t) = V₀ sin(ωt)` and `i(t) = I₀ sin(ωt)`. `V₀` and `I₀` are peak values in volts (V) and amperes (A); `v(t)` and `i(t)` are instantaneous values. The equations show that a signal repeats every `T = 1/f`; the sine argument is an angle in radians.

**Worked example.** A 50 Hz supply has peak voltage 170 V. Find its period and rms voltage. `T = 1/f = 1/50 = 0.020 s`; `Vᵣₘₛ = 170/√2 ≈ 120 V`. The reciprocal is used because 50 complete cycles occur each second.

## 20.1.3 Phase of AC
A **phasor** is a rotating-vector representation of a sinusoid. Compare the angle of two phasors at the same frequency: reaching a peak earlier means leading; later means lagging. A quarter-cycle is 90° or π/2 radians. Phase difference lets us predict whether current and voltage reinforce or oppose each other at a particular instant.

## 20.2 AC through a resistor
A resistor converts electrical energy into thermal energy. For an ideal resistor, Ohm's law applies at every instant: `v = iR`. If `v = V₀ sin(ωt)`, then `i = (V₀/R) sin(ωt)`. Voltage and current rise, cross zero and reach their peaks together: they are **in phase**. In the phasor diagram their arrows point in the same direction.

For rms quantities, `Iᵣₘₛ = Vᵣₘₛ/R`. The resistor is the part of an AC circuit that consumes average power; increasing R at fixed voltage lowers the current and power.

**Worked example.** A 200 Ω resistor is connected to a 36 V rms, 60 Hz supply. The current is `I = V/R = 36/200 = 0.180 A`. Its average power is `P = VI = 36 × 0.180 = 6.48 W`. Ohm's law is appropriate because the load is purely resistive and the voltage/current are in phase.

## 20.2.3 Phasor diagram of a resistive circuit
The resistor current and voltage phasors point in the same direction because their maxima and zero crossings occur together. This is the graphical meaning of “in phase”; there is no lead or lag angle.

## 20.3.1 AC through capacitors
A capacitor stores separated charge in an electric field. With DC it charges briefly and then blocks steady current; with AC, the changing voltage repeatedly charges and discharges it, so current continues to flow. Since `q = Cv`, differentiating gives `i = C(dv/dt)`.

## 20.3.2 Reactance of a capacitor
The opposition to AC due to capacitance is **capacitive reactance**, `X꜀ = 1/(ωC) = 1/(2πfC)`, measured in ohms (Ω). `C` is in farads (F), and `f` is in hertz. At fixed capacitance, a higher frequency means smaller `X꜀`, so more current can flow. At low frequency the capacitor offers greater opposition.

**Worked example.** For `C = 100 μF` at `f = 50 Hz`, `X꜀ = 1/(2π × 50 × 100 × 10⁻⁶) ≈ 31.8 Ω`. With 12 V rms across an ideal capacitor, `I = V/X꜀ ≈ 0.377 A`. Use reactance, not DC resistance, because the opposition depends on signal frequency.

## 20.3.3 Phasor diagram of a capacitive circuit
For sinusoidal AC, capacitor current reaches its peak one quarter-cycle before voltage: **current leads voltage by 90°**. Draw the current phasor 90° ahead of the voltage phasor. The lead direction is easy to reverse accidentally, so use `i = C(dv/dt)` to check it.

## 20.4 AC through an inductor; choke coil
An inductor stores energy in its magnetic field. When its current changes, the changing magnetic field induces a back emf that opposes that change (Lenz's law). The source must first overcome this back emf, so in an ideal inductor **voltage leads current by 90°**.

## 20.4.1 Inductive reactance
The opposition is **inductive reactance**, `Xₗ = ωL = 2πfL` in ohms; `L` is inductance in henries (H). Increasing frequency or inductance increases the opposition. This is the opposite frequency trend to a capacitor. A **choke coil** uses an inductor to oppose changing or high-frequency current while allowing steady DC much more readily; it is useful for filtering unwanted AC ripple or noise.

**Worked example.** A 0.020 H coil is connected to 50 Hz AC. `Xₗ = 2π × 50 × 0.020 = 6.28 Ω`. The formula is selected because the component is an ideal inductor; the result is reactance, not its wire resistance.

## 20.5 Impedance and phase angle
Resistance and reactance both oppose AC, but they are not interchangeable: resistance dissipates energy, while ideal reactance stores and returns energy. Their combined opposition is **impedance** `Z`, measured in ohms. In a series circuit, inductive and capacitive reactances act in opposite phasor directions, so the net reactance is `X = Xₗ − X꜀`. The right-triangle relation is `Z = √(R² + X²)`, and `Iᵣₘₛ = Vᵣₘₛ/Z`.

The phase angle satisfies `tan φ = X/R`. Positive `X` means net inductive behaviour (current lags); negative `X` means net capacitive behaviour (current leads). The sign tells the direction of the phase difference; impedance magnitude is never negative.

## 20.5.1 RC series circuit
The same current passes through both series components. `Vᵣ = IR` is in phase with current, while `V꜀ = IX꜀` lags current by 90°. The source voltage is their phasor sum, not their ordinary arithmetic sum: `Z = √(R² + X꜀²)` and `tan |φ| = X꜀/R`. The circuit is capacitive, so current leads source voltage.

## 20.5.2 RL series circuit
The resistor and inductor share the same current. `Vᵣ = IR` is along the current phasor and `Vₗ = IXₗ` is 90° ahead. Therefore `Z = √(R² + Xₗ²)` and `tan φ = Xₗ/R`; the current lags the supply voltage. This is why a larger inductance or frequency can reduce current even when the supply voltage is unchanged.

## 20.5.3 Series RLC circuit
In a series RLC circuit, current is common to R, L and C. The opposing reactive voltages combine as `I(Xₗ − X꜀)`, giving `Z = √[R² + (Xₗ − X꜀)²]`. Compare `Xₗ` with `X꜀` before choosing whether the circuit is inductive or capacitive. The source voltage is the phasor sum of `Vᵣ` and the *net* reactive voltage.

**Worked example.** A series circuit has `R = 30 Ω`, `Xₗ = 80 Ω`, `X꜀ = 40 Ω`, and `Vᵣₘₛ = 120 V`. Net reactance is `40 Ω`; hence `Z = √(30² + 40²) = 50 Ω`, `I = 120/50 = 2.4 A`, and `φ = tan⁻¹(40/30) ≈ 53.1°` (current lags). Subtracting reactances first is essential because L and C have opposite phase.

## 20.5.4 AC power and power factor
Instantaneous power is `p = vi`. In an AC circuit the average over a cycle is `P = Vᵣₘₛ Iᵣₘₛ cos φ`, in watts (W). The factor `cos φ` is the **power factor**: it is 1 for a pure resistor and 0 for an ideal pure capacitor or inductor. Reactive components can carry current and exchange stored energy while using no net energy over a full ideal cycle. Real circuits still have losses.

## 20.5.5 Series resonance
Resonance occurs when `Xₗ = X꜀`. Since `2πfL = 1/(2πfC)`, the resonant frequency is `f₀ = 1/(2π√LC)` in hertz. At series resonance the net reactance is zero, `Z = R`, the phase angle is zero, and current is greatest for a fixed source voltage. Below resonance the series circuit is capacitive; above it, inductive. A sharper resonance (higher Q) means a narrower frequency response; for an ideal series RLC circuit `Q = ω₀L/R = 1/(ω₀CR)`.

**Worked example.** With `L = 0.20 H` and `C = 50 μF`, `f₀ = 1/[2π√(0.20 × 50 × 10⁻⁶)] ≈ 50.3 Hz`. The product LC sets the resonant frequency; R controls the sharpness, not this ideal frequency.

## 20.5.6 Parallel RL circuit
The resistor and inductor share the same supply voltage. Resistor current `Iᵣ = V/R` is in phase with voltage; inductor current `Iₗ = V/Xₗ` lags by 90°. The total supply current is the phasor sum, `Iₛ = √(Iᵣ² + Iₗ²)`. It is not `Iᵣ + Iₗ`, because the branch currents are out of phase. Lowering frequency lowers `Xₗ` and raises the inductor-branch current.

## 20.5.7 Parallel RC circuit
The resistor and capacitor also have common voltage. `Iᵣ = V/R` is in phase and `I꜀ = V/X꜀` leads by 90°. Their supply-current magnitude is `Iₛ = √(Iᵣ² + I꜀²)`. Since `X꜀` decreases as frequency rises, the capacitor branch carries more current at higher frequency. This is the current-phasor counterpart of the series RC voltage triangle.

## 20.5.8 Parallel RLC circuit
All three branches have the same rms voltage, but separate currents. `Iᵣ = V/R`, `Iₗ = V/Xₗ` and `I꜀ = V/X꜀`. Resistor current is in phase, inductor current lags by 90°, and capacitor current leads by 90°. The reactive branch currents oppose one another, so the net quadrature component is `I꜀ − Iₗ`.

## 20.5.9 Phasor diagram of a parallel RLC circuit
Use the supply voltage as the reference phasor. Draw `Iᵣ` horizontally, and `I꜀ − Iₗ` vertically; the hypotenuse is supply current: `Iₛ = √[Iᵣ² + (I꜀ − Iₗ)²]`. The phase angle follows from `tan φ = (Iₗ − I꜀)/Iᵣ` when positive is defined as inductive. This current triangle is the parallel-circuit analogue of the series impedance triangle.

## 20.5.10 Parallel resonance
Parallel resonance (often called anti-resonance or current resonance) occurs when the inductor and capacitor branch currents cancel. The supply current is then limited mainly by the resistive branch. The current-versus-frequency graph has a dip at the resonant frequency, unlike the series circuit's current peak. Both use `f₀ = 1/(2π√LC)` in the ideal case, but their response to the source differs: a series resonator is a low-impedance path at resonance; a parallel resonator is a high-impedance path.

**Worked example (textbook-style).** A parallel RLC circuit has `R = 5 Ω`, `L = 0.020 H`, and `C = 0.005 F`. Find its ideal resonant frequency. `f₀ = 1/[2π√(LC)] = 1/[2π√(0.020 × 0.005)] ≈ 15.92 Hz`. The LC product sets the ideal resonant frequency; R affects the circuit's response and current, not this ideal value.

## 20.5.11 Maximum power transfer
For a resistive source and load, maximum power is delivered when load resistance equals source resistance. In AC, the general condition is **conjugate matching**: the load impedance cancels the source's reactive part and matches its resistive part. Matching maximizes delivered power, but does not necessarily maximize efficiency because power is also dissipated in the source.

## 20.6.1 Metal detectors
An AC-driven search coil creates a changing magnetic field. A nearby conducting object develops eddy currents; those currents create their own magnetic field, changing the detector coil's response. Electronics sense the change and trigger a sound or display. The principle links induction with AC excitation.

## 20.6.2 Electrocardiograph
An ECG records voltage changes associated with the heart's electrical activity using skin electrodes, amplification and a time graph. It does not directly show the mechanical pumping force; clinicians interpret the waveform to assess rhythm and other features.

## 20.6.3 Oscillator circuit
An oscillator uses feedback and energy from a supply to produce a repeating electrical signal at a selected frequency. A radio transmitter uses this stable signal as its carrier; modulation then varies the carrier to encode information.

## 20.6.4 Resonance in a radio tuning circuit
An adjustable LC circuit resonates near the selected station's frequency. At resonance its response is strongest (or, in a rejector arrangement, weakest), helping separate the desired signal from nearby frequencies. Changing capacitance or inductance changes `f₀`; this is the physics behind tuning.

## Chapter summary
Use rms values for ordinary AC power calculations. Resistors keep voltage and current in phase; capacitors make current lead; inductors make current lag. Reactance depends on frequency, and the net RLC reactance is `Xₗ − X꜀`. Combine voltages in series and currents in parallel as phasors. At resonance `Xₗ = X꜀`; the effect on source current depends on whether the circuit is series or parallel.

## Formula sheet
| Quantity | Relationship | Units / use |
| --- | --- | --- |
| Period and frequency | `f = 1/T`, `ω = 2πf` | s, Hz, rad s⁻¹ |
| Sinusoidal signal | `v = V₀ sin(ωt)`, `i = I₀ sin(ωt)` | Instantaneous values |
| RMS values | `Vᵣₘₛ = V₀/√2`, `Iᵣₘₛ = I₀/√2` | Sinusoidal AC |
| Reactance | `X꜀ = 1/(ωC)`, `Xₗ = ωL` | Ω |
| Series impedance | `Z = √[R² + (Xₗ − X꜀)²]` | Ω |
| AC current and power | `I = V/Z`, `P = VI cos φ` | A, W |
| Resonant frequency | `f₀ = 1/(2π√LC)` | Hz |
| Series-circuit quality factor | `Q = ω₀L/R` | Dimensionless |

## Common mistakes
- Treating rms and peak values as interchangeable; for a sine wave they differ by √2.
- Saying that current leads in an inductor; it lags. In a capacitor, current leads.
- Adding `Xₗ` and `X꜀` instead of taking their difference in a series RLC circuit.
- Adding out-of-phase branch currents arithmetically in a parallel circuit.
- Claiming all current is zero at parallel resonance; the *supply's reactive component* cancels, while branch currents can remain large.

## NED entry-test focus
- Read phase from a graph: one quarter-period corresponds to 90°.
- At fixed C, `X꜀ ∝ 1/f`; at fixed L, `Xₗ ∝ f`.
- At series resonance, current is maximum and power factor is 1; ideal parallel resonance has minimum supply current.
- Convert microfarads to farads and use rms voltage unless the question explicitly gives peak values.
- A frequency-response graph distinguishes series current peak from parallel current dip.
