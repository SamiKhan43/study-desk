# Unit 22 — Solid State Electronics

## Chapter introduction
Semiconductors sit between conductors and insulators: small changes in doping, temperature, light or voltage can strongly change how they carry current. Engineers use this control to build one-way diodes, switches, amplifiers and solar cells. This chapter develops those devices in order: charge carriers, a p–n junction, diode applications, transistors, then operational amplifiers.

## Learning objectives
- Explain intrinsic and doped semiconductors, electron–hole pairs, p-type and n-type material.
- Describe the depletion region, diode biasing and the shape of the I–V curve.
- Explain rectifiers, LEDs, photodiodes and photovoltaic cells.
- Analyse transistor currents, operating regions, configurations, switching and amplification.
- Apply ideal op-amp rules to comparators, feedback, virtual earth, and inverting/non-inverting gain.

## 22.1.1 Intrinsic and extrinsic semiconductors
Pure silicon and germanium are **intrinsic** semiconductors. At ordinary temperatures, some electrons gain enough energy to cross the small band gap into the conduction band. Adding a small, controlled impurity is **doping**, producing an **extrinsic** semiconductor with a deliberately changed carrier concentration. Intrinsic material has equal electron and hole concentrations; doped material has one carrier type in the majority, but minority carriers still exist.

## 22.1.2 Production of p-type and n-type semiconductors
A group-V donor (for example phosphorus) has an extra valence electron and makes n-type material, where electrons are majority carriers. A group-III acceptor (for example boron) leaves an available bond vacancy and makes p-type material, where holes are majority carriers. The material remains electrically neutral overall; “n-type” does not mean the whole crystal has a negative charge.

## 22.1.3 Electrons and holes in a semiconductor
An electron promoted into the conduction band leaves a vacancy in the valence band called a **hole**. The electron and hole are created as a pair; both can carry current. Under an electric field, conduction electrons drift one way and holes behave as positive carriers drifting the other way. A moving hole is a useful description of a sequence of neighbouring electrons filling vacancies; it is not a proton travelling through the crystal.

## 22.2–22.2.1 Formation of a p–n junction
Joining p- and n-type regions within one crystal creates a junction. Initially, the high carrier concentration on each side drives diffusion: electrons cross from n to p and holes from p to n. They recombine near the boundary, leaving fixed ionized donor and acceptor atoms. This region is depleted of mobile carriers and is called the **depletion layer**. Its electric field creates a built-in potential barrier that opposes further diffusion. At equilibrium, diffusion and field-driven drift balance.

## 22.2.2 P–N junction as a diode
A diode is a p–n junction designed to conduct readily in one direction. Its asymmetrical current response makes it useful for rectification, signal control and protection.

## 22.2.3 Diode biasing
In **forward bias**, connect p to the positive supply and n to the negative. The applied field reduces the barrier and narrows the depletion layer; once sufficiently forward biased, current rises rapidly. Typical textbook silicon and germanium turn-on values are about 0.7 V and 0.3 V, respectively (not exact constants for every diode). In **reverse bias**, p connects to negative and n to positive. The barrier grows and the depletion region widens, leaving only a small leakage current until breakdown. A large reverse current can damage an ordinary diode unless limited.

## 22.2.4 I–V characteristics of a p–n junction
On the I–V graph, forward current bends sharply upward after the knee; reverse current is small until breakdown. A diode is nonlinear, so a single fixed resistance does not describe it at all voltages. The knee voltage is an approximate operating feature, not an abrupt universal threshold.

## 22.2.5 Rectification
Rectification converts AC into a one-direction (pulsating DC) output. A **half-wave** rectifier passes one half-cycle and blocks the other; its ripple repeats at the input frequency. A **full-wave** rectifier turns both half-cycles into the same load-current direction, so the ripple frequency is twice the input frequency. A centre-tapped circuit can use two diodes; a bridge uses four. Rectified output is not automatically smooth DC—a filter capacitor can reduce ripple.

For a switch-and-lamp analogy, a diode is like a one-way valve: it permits current in its forward direction and blocks it in reverse. This explains the waveform without suggesting that current flows only during the positive half-cycle in every possible circuit; orientation and load wiring matter.

## 22.2.6 LED, photodiode and photovoltaic cell
An **LED** is forward biased. Electrons and holes recombine and release energy as photons; the semiconductor's energy gap helps determine the light colour. LEDs are efficient indicator and lighting sources.

A **photodiode** is commonly operated in reverse bias. Incident photons create electron–hole pairs, increasing the measurable current; brighter illumination generally produces more photocurrent. It is a detector used in optical links, light meters and barcode readers.

A **photovoltaic cell** uses light-generated carriers and the junction's internal electric field to produce an emf and current in an external circuit. It supplies electrical energy rather than merely sensing light. Multiple cells are connected to obtain useful panel voltage and current.

## 22.3 Transistor structure
A bipolar junction transistor has emitter, base and collector layers: NPN or PNP. The emitter is heavily doped, the base is very thin, and the collector collects carriers.

## 22.3.1 NPN and PNP comparison
An NPN has n–p–n layers; a PNP has p–n–p layers. Their bias polarities and conventional-current directions are reversed. In circuit symbols the emitter arrow points outward for NPN and inward for PNP. Both can amplify or switch; neither type is inherently “on” without suitable bias.

## 22.3.2 Operation of transistors
In normal active operation the base–emitter junction is forward biased and the base–collector junction reverse biased. A small base current controls a larger collector current. For an NPN device conventional current enters the collector and base and leaves the emitter; electron drift is opposite conventional current.

## 22.3.3 Transistor current equation
The transistor current relation is `Iₑ = I꜀ + Iᵦ` (Kirchhoff's current law). Common-emitter current gain is `β = I꜀/Iᵦ`; common-base gain is `α = I꜀/Iₑ`. Thus `β = α/(1 − α)` and `α = β/(β + 1)`. These gains are dimensionless.

**Worked example.** A transistor has `β = 50` and base current `Iᵦ = 20 μA`. `I꜀ = βIᵦ = 50 × 20 μA = 1.0 mA`; `Iₑ = I꜀ + Iᵦ = 1.02 mA`. The common-emitter gain applies because β is defined as collector current divided by base current.

## 22.3.4 Transistor characteristics and biasing
Transistor characteristic graphs show how input and output quantities vary. In a common-emitter output graph, collector current is plotted against collector–emitter voltage for selected base currents. In the **cutoff** region, base drive is insufficient and the transistor is off. In the **active** region, collector current is controlled approximately by base current, making amplification possible. In **saturation**, the transistor is fully on and increasing base current no longer produces the same proportional rise in collector current.

Biasing establishes the operating point. Fixed/base bias is simple but sensitive to transistor variation and temperature; emitter resistance and voltage-divider bias improve stability by providing feedback. A useful amplifier operating point leaves room for the signal to swing without clipping into cutoff or saturation.

## 22.3.5 Transistor as switch and amplifier
As a switch, a transistor is driven between cutoff (off) and saturation (on). A small control signal at the base can switch a larger load current, such as a lamp. A base resistor limits base current. As an amplifier, the transistor is biased in its active region; small input variations cause larger output variations. A common-emitter voltage amplifier usually inverts the signal, giving approximately 180° phase reversal. The textbook example with 3 V peak-to-peak output from 0.02 V peak-to-peak input has voltage gain `3/0.02 = 150`.

## 22.3.6 Common-collector and common-base configurations
“Common” names the terminal shared by input and output circuits. In a **common collector** (emitter follower), input is at the base and output at the emitter; voltage gain is close to, but less than, one, while current gain is high. It is useful as a buffer/impedance matcher. In a **common base** circuit, the base is shared, input is at the emitter and output at the collector; current gain α is below one and input impedance is low. In a **common emitter**, the emitter is shared; it is the familiar inverting voltage amplifier with substantial current gain.

## 22.4–22.4.1 Ideal operational amplifier
An op-amp amplifies the difference between its non-inverting (+) and inverting (−) inputs: `Vout = A₀(V₊ − V₋)` before output saturation. An ideal model has infinite open-loop gain and input impedance, zero output impedance, and unlimited bandwidth/slew rate. These are simplifying limits, not claims about real chips.

## 22.4.2 Op-amp as a comparator
Without negative feedback, even a tiny input difference multiplied by very large open-loop gain drives the output to a supply rail. If `V₊ > V₋`, the output goes positive; if `V₊ < V₋`, it goes negative (within the device's supply limits). This lets the circuit decide which voltage is greater. It does not provide a linearly amplified difference once saturated.

## 22.4.3 Negative feedback
Feeding part of the output back to the inverting input opposes the input difference. The closed-loop gain becomes smaller than open-loop gain but more predictable; distortion is reduced, bandwidth and stability improve, and output impedance is often reduced. Feedback must be negative for this stabilizing behaviour; positive feedback reinforces a difference and can cause switching or oscillation.

## 22.4.4 Inverting and non-inverting amplifier circuits
With negative feedback and operation away from the supply rails, an ideal op-amp has nearly equal input voltages and draws negligible input current. For an inverting amplifier, current through the input resistor is `I = Vᵢₙ/Rᵢₙ`; the same current flows through feedback resistance `Rᶠ`, so `Vout/Vin = −Rᶠ/Rᵢₙ`. The minus sign means 180° phase inversion. For a non-inverting amplifier, `Vout/Vin = 1 + Rᶠ/R₁`; output stays in phase and voltage gain is at least one.

**Worked example.** An inverting amplifier has `Rᵢₙ = 2 kΩ`, `Rᶠ = 10 kΩ`, and `Vᵢₙ = 0.20 V`. `Vout = −(10/2) × 0.20 = −1.0 V`. The negative sign is part of the answer and indicates inverted output.

## 22.4.5 Virtual earth approximation
If the non-inverting terminal is grounded, the inverting input is near 0 V without being physically connected to ground; this is a **virtual earth**. This approximation requires negative feedback and operation within the output limits. The input terminals draw negligible current in the ideal model, so current entering through the input resistor flows through the feedback path.

## Chapter summary
Donor doping makes n-type material; acceptors make p-type. Diffusion at their junction creates a depletion barrier. Forward bias narrows it; reverse bias widens it. Diodes rectify and convert light/current. A transistor uses a small base signal to control collector current. An op-amp with negative feedback follows ideal input rules and resistor ratios set predictable gain.

## Formula sheet
| Quantity | Relationship | Units / use |
| --- | --- | --- |
| Diode load current | `I = (Vsupply − Vdiode)/R` | A; include forward drop |
| Transistor currents | `Iₑ = I꜀ + Iᵦ` | A |
| Current gains | `β = I꜀/Iᵦ`; `α = I꜀/Iₑ` | Dimensionless |
| Gain conversion | `β = α/(1 − α)`; `α = β/(β + 1)` | Ideal current relations |
| Inverting op-amp | `Av = −Rᶠ/Rᵢₙ` | Dimensionless voltage gain |
| Non-inverting op-amp | `Av = 1 + Rᶠ/R₁` | Dimensionless voltage gain |
| Amplifier gain | `Av = Vout/Vin` | Use matching peak, rms or peak-to-peak measures |

## Common mistakes
- Reversing forward-bias connections: p goes positive, n negative.
- Treating holes as positive ions moving through the semiconductor.
- Calling a solar cell and a photodiode the same use: one supplies power; the other is primarily a sensor.
- Confusing `α` with `β`; β uses base current and can be much larger than one.
- Mixing transistor cutoff, active and saturation regions.
- Dropping the negative sign on inverting op-amp gain or assuming a comparator is a linear amplifier.
- Using virtual earth when the op-amp is saturated or lacks negative feedback.

## NED entry-test focus
- Silicon and germanium approximate forward drops: 0.7 V and 0.3 V.
- Full-wave rectification produces twice the input ripple frequency; half-wave keeps the input frequency.
- The transistor emitter current is the sum of base and collector currents.
- Common-collector is an emitter follower with voltage gain near unity.
- In ideal negative feedback, `V₊ ≈ V₋` and input currents are approximately zero.
- Inverting gain is negative; non-inverting gain is positive and at least one.
