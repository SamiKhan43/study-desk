# Unit 27 — Nuclear Physics

## Chapter introduction
The nucleus contains nearly all an atom's mass, yet it is tiny compared with the atom. Nuclear physics explains why some nuclei are stable, why unstable ones decay, and how a small change in nuclear mass can release large energy. These ideas connect medical tracers and radiation protection with reactors and the energy of stars.

## Learning objectives
- Use nuclide notation and distinguish isotopes; explain how a mass spectrograph separates isotopes.
- Describe alpha, beta, gamma decay, radioactive law, activity, half-life and decay graphs.
- Calculate mass defect, binding energy, reaction Q-value and binding energy per nucleon.
- Explain fission, fusion, chain reactions, reactor components and stellar fusion.
- Distinguish radiation exposure, absorbed/equivalent dose, medical uses and radioactive tracers.

## 27.1 Atomic nucleus, nuclide notation and isotopes
A nucleus contains protons and neutrons (nucleons). In notation `ᴬ_ZX`, `Z` is proton/atomic number, `A` is mass/nucleon number, and neutron number is `N = A − Z`. For example, `²⁷₁₃Al` has 13 protons and 14 neutrons. A neutral atom also has Z electrons, but electrons are not counted in A.

**Isotopes** have the same Z but different neutron numbers and hence different A. They have similar chemical behaviour because they have the same electron arrangement, but nuclear stability and mass can differ. Hydrogen isotopes are protium (0 neutrons), deuterium (1) and tritium (2). Isotopes may be stable or radioactive.

## 27.1.4 Mass spectrograph
A mass spectrograph ionizes atoms, accelerates and selects ions, then bends them in a magnetic field. In a velocity selector, crossed electric and magnetic forces balance for undeflected ions: `qE = qvB₁`, so `v = E/B₁`. In the analysing field `B₂`, a perpendicular magnetic force bends an ion into a circle: `qvB₂ = mv²/r`; therefore `m/q = B₂r/v`. Ions with different mass-to-charge ratios hit different positions. Peak locations identify isotope masses; peak heights estimate relative abundance.

**Worked example.** An ion travels at `2.0 × 10⁵ m/s`, has charge `q = 1.60 × 10⁻¹⁹ C`, enters `B₂ = 0.50 T` and follows radius `r = 0.10 m`. `m = qB₂r/v = (1.60 × 10⁻¹⁹ × 0.50 × 0.10)/(2.0 × 10⁵) = 4.0 × 10⁻²⁶ kg`. The circular-motion relation is used because the magnetic force is perpendicular to velocity and supplies centripetal force.

## 27.2–27.2.1 Radioactivity and decay modes
Radioactivity is the spontaneous transformation of an unstable nucleus. Natural radioactivity comes from unstable nuclei occurring naturally; induced radioactivity follows a nuclear reaction that makes a nucleus unstable. Decay is not meaningfully controlled by ordinary temperature or chemical changes.

| Decay | Nuclear change | What is emitted |
| --- | --- | --- |
| Alpha (α) | `A → A−4`, `Z → Z−2` | Helium-4 nucleus, charge +2e |
| Beta minus (β⁻) | `A` unchanged, `Z → Z+1` | Electron and antineutrino |
| Beta plus (β⁺) | `A` unchanged, `Z → Z−1` | Positron and neutrino |
| Electron capture | `A` unchanged, `Z → Z−1` | Inner electron captured; neutrino |
| Gamma (γ) | `A` and `Z` unchanged | High-energy photon from an excited nucleus |

During β⁻ decay a neutron becomes a proton; during β⁺ decay a proton becomes a neutron. Gamma emission often follows another decay when the daughter nucleus is left excited. In every nuclear equation, check both total A and total charge/Z on each side.

## 27.2.2–27.2.3 Radioactive decay law; random and spontaneous nature
For a large sample, the probability of decay per nucleus per second is represented by decay constant `λ` (s⁻¹). The rate of decrease is proportional to the number N remaining: `dN/dt = −λN`. Solving gives `N = N₀e^(−λt)`. The minus sign indicates that parent nuclei decrease. A single nucleus's decay time cannot be predicted, but the behaviour of a large population follows this statistical law.

The decay curve falls steeply at first and then flattens, approaching but never reaching zero. A straight-line graph of `ln N` against t has gradient `−λ`. Equal time intervals remove equal *fractions*, not equal numbers, of the remaining nuclei.

## 27.2.4 Activity
Activity A is the number of decays per second: `A = −dN/dt = λN = A₀e^(−λt)`. Its SI unit is the becquerel (Bq), where `1 Bq = 1 s⁻¹`; `1 Ci = 3.7 × 10¹⁰ Bq`. Activity falls in the same proportion as the number of undecayed nuclei.

**Worked example.** A sample has `N = 3.0 × 10¹⁰` nuclei and `λ = 1.4 × 10⁻¹¹ s⁻¹`. `A = λN = 0.42 s⁻¹ = 0.42 Bq`. The product gives decays each second because λ is probability per second for each nucleus.

## 27.2.6–27.2.7 Exponential decay and half-life
Half-life `t₁/₂` is the time for N or activity to halve. Setting `N/N₀ = 1/2` gives `t₁/₂ = ln 2/λ ≈ 0.693/λ`. After n half-lives, `N = N₀/2ⁿ`; the number of half-lives is `n = t/t₁/₂`.

**Worked example.** A source starts with 80 mg of parent isotope and has a 6 h half-life. After 18 h, three half-lives have elapsed: `80 → 40 → 20 → 10 mg`. This repeated-halving method is quicker than evaluating an exponential when the time is an integer multiple of the half-life.

## 27.3 Mass defect and binding energy
When nucleons bind together, the nucleus has less mass than the separated particles. The mass defect is the mass equivalent of the nuclear binding energy.

## 27.3.1 Unified mass scale and mass defect
The atomic mass unit `u` is defined as one-twelfth of the mass of a neutral carbon-12 atom; `1 u ≈ 1.6605 × 10⁻²⁷ kg` and `1 u c² ≈ 931.5 MeV`. A bound nucleus has less mass than its separated nucleons. The mass defect is `Δm = Zmₚ + (A−Z)mₙ − m_nucleus`; the “missing” mass corresponds to binding energy `E_b = Δm c²`. Use a consistent convention for nuclear or atomic masses: if neutral atomic masses are used, electron masses must cancel appropriately.

**Worked example (deuteron).** One proton plus one neutron has mass `1.0073 u + 1.0087 u = 2.0160 u`. If the deuteron nucleus is `2.0136 u`, then `Δm = 0.0024 u`; `E_b = 0.0024 × 931.5 ≈ 2.24 MeV`. This uses `931.5 MeV/u` to convert a mass difference to energy. (The sum is 2.0160 u; do not copy the OCR typo 2.1060 u.)

## 27.3.2 Binding energy per nucleon
Binding energy per nucleon is `E_b/A`, the average binding energy associated with each proton or neutron. A larger value generally indicates a more tightly bound, more stable nucleus. The graph rises quickly for light nuclei, peaks near iron/nickel, then declines slowly for very heavy nuclei. This explains why joining light nuclei (fusion) or splitting very heavy nuclei (fission) can produce more tightly bound products and release energy.

## 27.4 Nuclear reactions
A nuclear reaction transforms one or more nuclei. Balance nucleon number, charge and total energy; the following subtopics show how to calculate the energy change and apply the conservation rules.

## 27.4.1 Energy released from nuclear reactions
A nuclear reaction changes a nucleus and may release or absorb energy. The Q-value is positive for an exothermic reaction and negative for an endothermic reaction: `Q = (m_initial − m_final)c²`. With masses in u, `Q(MeV) = Δm(u) × 931.5 MeV/u`. A negative Q means energy must be supplied.

## 27.4.2 Conservation of atomic and mass numbers
Balance the atomic number Z (electric charge) and mass number A (nucleon count) on both sides of every nuclear equation. For example, in alpha decay, `²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He`: the left and right totals are both A = 238 and Z = 92. These bookkeeping rules quickly reveal a missing particle or incorrect daughter nucleus.

## 27.4.3 Conservation of mass and energy
The total mass-energy is conserved. The textbook expresses this as `total mass before = total mass after + Q-value` for a reaction releasing energy. The mass difference is converted to kinetic energy of products and/or radiation according to `E = mc²`; mass alone need not be unchanged when energy is released.

## 27.4.4 Nuclear fission and fusion
**Fission** splits a heavy nucleus into lighter nuclei, often after neutron absorption; mass difference appears as kinetic energy, radiation and further neutrons. A uranium-235 fission releases roughly 200 MeV and typically 2–3 neutrons. **Fusion** joins light nuclei; it requires sufficiently high temperature and confinement to overcome electrostatic repulsion. Compare energy per unit mass or binding energy per nucleon—not just the energy of one reaction—when comparing them.

## 27.4.5 Fission chain reaction
Neutrons from one fission may cause further fissions. The reproduction factor k compares neutrons produced with neutrons lost. If `k < 1`, the chain dies away; `k = 1` is steady/critical; `k > 1` grows. A reactor controls the reaction; an uncontrolled chain reaction grows rapidly. Do not confuse the goal of a controlled reactor with stopping every individual fission.

## 27.4.6 Nuclear reactor
Fuel (fissionable material) provides nuclei. A **moderator** slows fast neutrons so they are more likely to produce further fission. **Control rods** absorb neutrons and regulate the chain. **Coolant** carries heat from the core to a steam/turbine-generator system. A biological **shield** reduces radiation reaching people. The reactor's nuclear energy becomes thermal energy, then mechanical and electrical energy; turbines do not convert nuclear mass directly into electricity in one step.

## 27.4.7 Fusion in the Sun and stars
The proton–proton chain fuses hydrogen nuclei into helium in Sun-like stars, releasing energy and neutrinos; its net energy release is about 26 MeV per completed chain. In hotter, more massive stars the carbon–nitrogen–oxygen (CNO) cycle uses C, N and O nuclei as catalysts to convert hydrogen to helium. Both processes release energy because the final nucleus has greater binding energy per nucleon. The stellar core's high temperature and pressure make fusion possible.

## 27.5 Radiation exposure
Ionizing radiation can remove electrons and damage molecules. Biological effect depends on radiation type, energy deposited, dose, exposure duration and tissue sensitivity. Radiation safety therefore considers both the physical dose and the kind of radiation.

## 27.5.1 Nuclear radiation exposure and biological effects
Alpha particles are weakly penetrating but strongly ionizing over short distances; beta particles penetrate farther; gamma rays are penetrating photons. External exposure comes from a source outside the body; internal exposure follows inhalation or ingestion of radioactive material. Risk depends on where energy is deposited and which tissues are exposed.

## 27.5.2 Dosimetry
**Absorbed dose** is deposited energy per mass, measured in gray (`1 Gy = 1 J/kg`). **Equivalent dose** accounts for radiation type and is measured in sievert (Sv); **effective dose** also weights tissue sensitivity. Activity in Bq describes decays per second, not dose to a person. Exposure in air has historically been expressed in roentgen; do not treat roentgen, Bq, Gy and Sv as interchangeable units. Personal dosimeters monitor cumulative exposure.

## 27.5.3 Medical uses of nuclear radiation
Radiation is used in X-ray/CT imaging, PET and other nuclear-medicine scans, targeted radiotherapy, brachytherapy, radioisotope therapy and sterilization. Imaging and treatment have different purposes and dose levels, so medical use is selected and monitored carefully.

## 27.5.4 Reducing radiation exposure
Reduce unnecessary exposure by limiting time near a source, increasing distance, and using suitable shielding. Medical benefit and risk are managed by selecting the required examination or treatment, limiting dose, shielding where appropriate, and using trained staff and monitoring.

## 27.5.5 Uses of radioactive tracers
A radioactive **tracer** follows the movement or uptake of a substance. PET tracers reveal metabolic activity; medical isotopes can help assess bone, thyroid or lung function. Tracers are also used in agriculture and industry to track fluid flow, leaks or uptake.

## Chapter summary
Nuclear notation counts protons and nucleons; isotopes differ in neutron number. Decay is random for an individual nucleus but follows an exponential law for a sample. Half-life and activity quantify decay. Mass defect becomes binding energy; the binding-energy curve explains fission and fusion. Reactors sustain controlled fission, stars fuse light nuclei, and radiation doses require units appropriate to activity, energy absorbed and biological effect.

## Formula sheet
| Quantity | Relationship | Units / use |
| --- | --- | --- |
| Neutron number | `N = A − Z` | Count |
| Magnetic mass analysis | `v = E/B₁`; `m/q = B₂r/v` | SI units |
| Decay law | `N = N₀e^(−λt)` | λ in s⁻¹ |
| Activity | `A = λN` | Bq |
| Half-life | `t₁/₂ = 0.693/λ` | Same time unit as `1/λ` |
| Half-life shortcut | `N = N₀/2ⁿ`, `n = t/t₁/₂` | Number n dimensionless |
| Mass-energy conversion | `E = Δmc²`; `1 u c² = 931.5 MeV` | J or MeV |
| Binding energy per nucleon | `E_b/A` | MeV per nucleon |
| Reaction Q-value | `Q = (mᵢ − m𝒻)c²` | Positive: energy released |
| Absorbed dose | `D = energy/mass` | Gy = J kg⁻¹ |

## Common mistakes
- Changing A in beta decay; beta changes Z while A remains the same.
- Changing A or Z in gamma emission; neither changes.
- Dropping the negative sign in `dN/dt = −λN`.
- Using `λ` for half-life without matching time units.
- Confusing activity (Bq) with absorbed dose (Gy) or biological dose (Sv).
- Adding proton and neutron masses incorrectly before finding mass defect.
- Reversing initial and final masses in Q: released energy requires `m_initial > m_final`.
- Saying fission/fusion energy is created from nothing; it comes from mass-energy difference.

## NED entry-test focus
- Balance both A and Z in nuclear equations before identifying a missing particle.
- `t = 3t₁/₂` leaves one-eighth of the original parent nuclei.
- Convert `Δm` in u to MeV by multiplying by 931.5.
- A larger binding energy per nucleon generally means greater stability.
- Reactor roles: fuel fissions; moderator slows; rods absorb; coolant transfers heat; shield reduces radiation.
- Read the decay graph as exponential: constant fractional decrease, not constant number decrease.
