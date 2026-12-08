# Unit 21 — Physics of Solids

## Chapter introduction
The same solid can be strong, flexible, electrically conducting or magnetic depending on how its atoms and electrons are arranged. This chapter connects visible behaviour—stretching a wire, bending a beam, heating a magnet—to microscopic structure. Begin with the structure of the material, then connect a measured force to deformation, and finally use energy bands and magnetic domains to explain electrical and magnetic behaviour.

## Learning objectives
- Distinguish crystalline, glassy/amorphous and polymeric structures.
- Calculate tensile stress, strain, Young's modulus, shear modulus and bulk modulus.
- Interpret force-extension/stress-strain graphs and distinguish elastic from plastic deformation.
- Explain conductors, semiconductors, insulators, superconductivity, magnetic domains, Curie temperature and hysteresis.

## 21.1 Classification of solids
In a **crystalline** solid, atoms repeat in an orderly pattern over long distances; table salt and diamond are examples. A **glass-like amorphous** solid lacks long-range repeating order and softens over a range rather than having a sharp melting point. **Polymeric** solids contain long molecular chains or networks, so their response can depend on time and how quickly they are stretched. These structures help explain why two materials respond differently to the same load.

## 21.1.1 Deformation
Deformation is a change in shape or size caused by force or temperature. Pulling produces tensile stress; pushing produces compressive stress. A force parallel to a surface can produce shear; pressure acting on every side can change volume. **Stress** measures applied force per area, while **strain** measures fractional deformation. Stress has units pascals (Pa); strain is a ratio and has no unit.

## 21.2 Mechanical properties of solids
Mechanical properties describe how a material responds to applied forces. The moduli below quantify resistance to three different kinds of deformation; the graphs then show where the simple elastic relationships stop applying.

## 21.2.1 Young's modulus
For a uniform rod under small tensile stress, `stress = F/A` and longitudinal `strain = ΔL/L`. In the linear elastic region, Young's modulus is `Y = stress/strain = FL/(AΔL)`, measured in pascals. A large Y means a stiff material: it stretches less for the same stress. Rearranging gives `ΔL = FL/(AY)`. The area is the cross-section perpendicular to the pulling force; for a round rod `A = πr²`.

**Worked example (textbook-style femur model).** A 62 kg load is supported by a 0.40 m long bone of radius 0.020 m; take `Y = 19 × 10⁹ Pa` and `g = 9.8 m s⁻²`. `F = mg = 607.6 N`; `A = π(0.020)² = 1.257 × 10⁻³ m²`. Then `ΔL = FL/(AY) = (607.6 × 0.40)/(1.257 × 10⁻³ × 19 × 10⁹) ≈ 1.02 × 10⁻⁵ m` (about 0.010 mm). This formula is appropriate because it relates the small elastic extension of a rod to force, length, area and stiffness.

## 21.2.2 Shear modulus
Shear stress is tangential force per area, `τ = F/A`. Shear strain is the sideways displacement divided by the height, `γ = Δx/L` (approximately the small angle in radians). The shear modulus is `G = τ/γ`, in Pa. It measures resistance to shape change when opposite faces slide; it does not describe a simple lengthwise stretch.

**Worked example.** A block 1.5 cm high shifts 0.0152 mm under shear. Convert first: `L = 0.015 m`, `Δx = 1.52 × 10⁻⁵ m`; therefore `γ = 1.52 × 10⁻⁵/0.015 = 1.01 × 10⁻³`. With `G = 4.5 × 10¹⁰ Pa`, shear stress is `τ = Gγ = 4.55 × 10⁷ Pa`. For top-face area 0.25 m², `F = τA ≈ 1.14 × 10⁷ N`. The displacement/height ratio is required because shear is angular distortion, not extension.

## 21.2.3 Bulk modulus and compressibility
Uniform pressure changes a body's volume. The bulk modulus is `B = −Δp/(ΔV/V)`, in Pa; the minus sign reflects that increased pressure normally produces a negative volume change. A large B means a material is difficult to compress. Compressibility is its reciprocal, `κ = 1/B`, measured in Pa⁻¹ (equivalently m² N⁻¹). Gases are far more compressible than liquids or solids.

## 21.2.4–21.2.5 Force-extension graphs; elastic and plastic behaviour
At first, many solids obey Hooke's law: force is proportional to extension, and the graph is a straight line. The gradient of a force-extension graph is stiffness; the gradient of a stress-strain graph in its linear region is Young's modulus. The **proportional limit** marks where the straight-line relationship fails. Up to the **elastic limit**, removing the load returns the sample to its original length. Beyond it, **plastic deformation** leaves a permanent extension. **Ultimate tensile stress** is the greatest tensile stress reached; fracture occurs when the sample breaks.

A brittle material breaks with little plastic stretch. A ductile material can undergo substantial plastic extension before breaking. Polymer curves can depend on time and stretching rate (viscoelastic behaviour). Do not label every sloping section of a graph elastic: after the elastic limit, a material may keep extending but no longer return fully.

## 21.3 Electrical properties of solids
Resistivity `ρ` describes a material's opposition to current; conductivity `σ = 1/ρ` describes how readily it conducts. For a uniform wire, `R = ρL/A`. In metals, greater temperature usually means stronger lattice vibration and more electron scattering, so resistance rises. Carrier concentration and mobility also affect conductivity.

Certain crystals are **piezoelectric**: mechanical pressure can separate charge and create a voltage across the crystal. Applying a voltage can also deform the crystal (the inverse piezoelectric effect). This links mechanical stress with electrical response and is useful in sensors, sound-producing devices and precise oscillators.

## 21.3.1 Energy bands in solids
When many atoms form a solid, their closely spaced electron energy levels form **bands**. The valence band contains bound bonding electrons; the conduction band contains mobile electrons. The energy gap between them has no allowed electron states. This energy-band picture explains why electrical behaviour depends on a solid's atomic structure.

## 21.3.2 Classification of solids by energy bands
An insulator has a large energy gap, so ordinary thermal energy does not create many mobile carriers. A semiconductor has a smaller gap: heating or light can lift electrons into the conduction band and leave mobile positive **holes** in the valence band. Both electrons and holes can carry current. In a conductor, overlapping or partly filled bands provide mobile electrons without first crossing a large gap.

## 21.3.3–21.3.4 Superconductors and applications
Below a material-specific critical temperature `T꜀`, a superconductor can have zero electrical resistance and expel magnetic flux from its interior (the **Meissner effect**). Zero resistance allows a current to persist without ordinary resistive heating, but cooling and critical-field/current limits matter in real systems. Superconducting magnets provide the strong, stable fields used in MRI. Superconductors are also used in particle accelerators, magnetic levitation, compact powerful motors and research into fast, low-loss circuits; cooling infrastructure is a practical cost.

## 21.4.1 Magnetic properties of solids
**Diamagnetic** materials acquire a weak magnetization opposite the applied field; **paramagnetic** materials have unpaired moments that align weakly with an external field; **ferromagnetic** materials can align strongly and retain magnetization. These are not interchangeable labels: the first two effects are weak, while ferromagnetism involves collective alignment.

## 21.4.2 Magnetic domains
A ferromagnet contains regions called **domains**, each with many atomic magnetic moments aligned. In an unmagnetized sample, domains point in different directions and their effects largely cancel. An applied field grows domains pointing along the field and rotates others, producing net magnetization. Some alignment remains after removing the field; that remanence is why a permanent magnet stays magnetized.

## 21.4.3 Curie point
Above its Curie temperature, a ferromagnet loses its long-range spontaneous alignment and behaves as a paramagnet. Heating disrupts the ordering of magnetic moments. For paramagnets, Curie's law gives susceptibility `χ = C/T` (C is the material's Curie constant and T is kelvin); it is not a general formula for every magnetic material.

## 21.4.4 Hard and soft ferromagnets
Hard ferromagnets have large coercivity and retain magnetization, making them suitable for permanent magnets. Soft ferromagnets magnetize and demagnetize readily, making them suitable for transformer cores and electromagnets that reverse frequently. Material choice depends on whether retention or easy reversal is wanted.

## 21.4.5 Hysteresis loss
As magnetizing field H cycles, magnetization does not follow the same path on increasing and decreasing H: this lag is **hysteresis**. Energy is not fully recovered on each cycle, so some is released as heat. The loop area represents energy lost per unit volume per cycle; loss per second also depends on cycling frequency. Soft magnetic cores reduce this loss.

## 21.4.6 Synthesis of the hysteresis loop
On a B–H graph, the horizontal axis is magnetizing field strength (proportional to magnetizing current for a fixed coil/core setup); the vertical axis is the material's magnetic response. Increasing current drives the material toward saturation. Reducing the field does not retrace the same path, producing a closed loop. Its width indicates coercivity; its area indicates energy loss.

## 21.4.7 Hysteresis loops for permanent and temporary magnets
A broad loop with high remanence and coercivity suits a permanent magnet. A narrow, steep loop with low area suits a temporary magnet/core that must reverse with little loss. Read the graph axes carefully: loop width and loop area answer different questions.

## Chapter summary
Stress is force per area; strain is fractional deformation. Each elastic modulus is a stress-to-strain ratio for a different deformation: length, shear shape or volume. Energy-band gaps explain electrical classes; domains explain ferromagnetism. The hysteresis loop helps select a material according to whether retention or low cyclic energy loss is wanted.

## Formula sheet
| Quantity | Relationship | Units / use |
| --- | --- | --- |
| Normal stress and strain | `σ = F/A`; `ε = ΔL/L` | Pa; dimensionless |
| Young's modulus | `Y = σ/ε = FL/(AΔL)` | Pa |
| Shear modulus | `G = (F/A)/(Δx/L)` | Pa |
| Bulk modulus | `B = −Δp/(ΔV/V)` | Pa |
| Compressibility | `κ = 1/B` | Pa⁻¹ |
| Resistance of a uniform wire | `R = ρL/A`; `σconductivity = 1/ρ` | Ω, Ω m, S m⁻¹ |
| Curie's law (paramagnet) | `χ = C/T` | T in kelvins |

## Common mistakes
- Giving strain a unit: it is a ratio.
- Using radius as the area; a circular cross-section is `πr²`.
- Confusing stiffness (modulus) with strength (maximum stress before failure).
- Assuming elastic and plastic deformation both disappear when the load is removed.
- Calling the loop's width its energy loss: energy loss is proportional to loop **area**.
- Treating superconductivity as ordinary perfect conductivity at every temperature and field.

## NED entry-test focus
- Check units before substituting: centimetres to metres, millimetres to metres, and GPa to Pa.
- On a stress-strain graph, elastic modulus is the initial straight-line gradient; ultimate tensile stress is the maximum.
- Compare crystalline order with amorphous lack of long-range order; identify polymer chains.
- Insulator: large gap; semiconductor: small gap; conductor: overlapping/partly filled bands.
- Narrow hysteresis loop means low loss; wide loop and high coercivity suit permanent magnets.
