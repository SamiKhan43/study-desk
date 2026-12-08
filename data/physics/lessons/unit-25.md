# Unit 25 — Quantum Physics

## Chapter introduction
Classical physics treats energy as continuously variable and light as a wave. Experiments on hot objects, photoelectrons and X-ray scattering showed that this picture is incomplete. Quantum physics introduces discrete energy exchange and wave–particle duality: photons behave like particles in some interactions, while matter particles can diffract like waves.

## Learning objectives
- Explain black-body spectra, the failure of classical theory and Planck's energy quanta.
- Use photon energy and momentum in photoelectric and Compton-effect calculations.
- Apply conservation laws to pair production and annihilation.
- Use de Broglie wavelength and uncertainty relations; describe electron diffraction and microscopy.

## 25.1 Quantum theory of radiation
The radiation from hot objects exposed a conflict between classical wave theory and experiments. Planck's quantization and Einstein's photon model explain the observed spectra and energy exchange.

## 25.1.1 Black-body radiation
An ideal **black body** absorbs all incident radiation and emits a spectrum determined only by its temperature. A warm object emits mainly infrared; hotter objects glow red, then yellow/white. As temperature rises, total emission increases and the peak shifts to shorter wavelength. A spectrum graph plots intensity against wavelength or frequency: distinguish a shift of the peak from an increase in the curve's total area.

## 25.1.2 Classical ideas and the ultraviolet catastrophe
The Rayleigh–Jeans classical model describes long wavelengths reasonably but predicts unlimited energy at very short wavelengths. This impossible divergence is the ultraviolet catastrophe. Wien's displacement law and Stefan–Boltzmann's law describe important observed trends: `λmax T = 2.90 × 10⁻³ m K`, and total radiated power `P = σAT⁴`, where `σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴` and A is surface area. Use kelvins. A fourfold temperature increase makes peak wavelength one quarter as large and power per area 4⁴ = 256 times as large.

## 25.1.3–25.1.4 Planck's hypothesis and photons
Planck resolved the black-body problem by proposing that oscillators exchange energy in discrete amounts: `Eₙ = n h f`, where n is an integer and `h = 6.626 × 10⁻³⁴ J s`. The smallest exchange at frequency f is `hf`. Einstein's photon model assigns each light quantum energy `E = hf = hc/λ` and momentum `p = h/λ`. Higher frequency means higher photon energy; intensity mainly changes how many photons arrive per second, not each photon's energy.

**Worked example.** A 400 nm photon has `E = hc/λ = (6.626 × 10⁻³⁴)(3.00 × 10⁸)/(400 × 10⁻⁹) = 4.97 × 10⁻¹⁹ J`. Divide by `1.602 × 10⁻¹⁹ J/eV` to obtain about 3.10 eV. This formula is selected because the input is a single photon's wavelength.

## 25.2 Photoelectric effect
The photoelectric effect is the emission of electrons from a material when light supplies enough energy. Its observations test whether light energy arrives continuously or in discrete photons.

## 25.2.1 Photoelectric-effect phenomenon
When light shines on a suitable metal, electrons can escape. Emission requires a threshold frequency; increasing intensity above threshold increases photocurrent; increasing frequency increases the maximum electron kinetic energy; emission has negligible delay. The stopping potential `Vₛ` is the reverse voltage that just stops the most energetic electrons, so `Kmax = eVₛ`.

## 25.2.2 Quantum explanation of the photoelectric effect
Einstein's photon explanation is `hf = φ + Kmax`, or `Kmax = hf − φ = eVₛ`, where φ is work function (minimum escape energy, J or eV). Threshold frequency is `f₀ = φ/h`; below it, increasing intensity alone cannot eject electrons. Frequency controls energy per photon; intensity controls photon count and hence current.

**Worked example.** A metal has `φ = 2.0 eV` and is illuminated by photons of 3.1 eV. `Kmax = 3.1 − 2.0 = 1.1 eV`; the stopping potential is 1.1 V because one electron gains 1 eV per volt. The energy balance is used because one photon transfers its energy to one electron.

Photocells convert light changes into current; photovoltaic cells use junctions to deliver electrical power. These applications depend on light-created mobile charges, though the device designs differ.

## 25.3 Compton effect
Compton scattering provides evidence that photons carry momentum: a scattered photon transfers energy and momentum to an electron, so its wavelength changes.

## 25.3.1 Particle model of photons with energy and frequency
Photons carry energy `E = hf` and momentum `p = h/λ`. These particle properties are needed to account for energy and momentum transfer in scattering. Increasing frequency increases the energy of each photon; it does not by itself state how many photons arrive.

## 25.3.2 Compton effect qualitatively
An X-ray or gamma photon collides with an electron, transfers energy and momentum, and leaves at a new angle with a longer wavelength. The electron recoils. The shift is `Δλ = λC(1 − cos θ)`, where `λC = h/(mₑc) = 2.426 × 10⁻¹² m` and θ is the photon scattering angle. The shift depends on angle and electron mass, not on the original wavelength. At 0° it is zero; at 180° it is largest, `2λC`.

**Worked example.** At θ = 90°, `Δλ = 2.426 pm × (1 − 0) = 2.426 pm`. If the incident wavelength is 0.010 nm (10 pm), the scattered wavelength is 12.426 pm. Add the shift because the photon loses energy and wavelength increases.

## 25.4 Pair production
A sufficiently energetic photon can create a particle–antiparticle pair. The conversion must satisfy energy, momentum and charge conservation.

## 25.4.1 Conservation laws in pair production
A high-energy photon near a nucleus can produce an electron–positron pair. Rest energy requires at least `2mₑc² = 1.022 MeV`; any excess becomes kinetic energy, and the nearby nucleus helps conserve momentum. Charge is conserved: the pair's total charge is zero. Energy, momentum and charge must all balance; checking energy alone is insufficient.

## 25.5 Annihilation of matter
When a particle meets its antiparticle, their rest energy and kinetic energy can be converted into other particles or photons, subject to conservation laws.

## 25.5.1 Conservation laws in annihilation of matter
In electron–positron annihilation, rest mass becomes photons. If the pair is initially nearly at rest, two photons travel in opposite directions, each with 0.511 MeV, conserving both energy and momentum. A single photon cannot carry the initial zero momentum and positive energy simultaneously in this situation.

## 25.6 Wave nature of particles
Quantum experiments show that particles can produce interference and diffraction. De Broglie's relation connects a particle's momentum to its wavelength.

## 25.6.1 De Broglie matter waves
De Broglie proposed that a moving particle has wavelength `λ = h/p`; for a non-relativistic particle `p = mv`, so `λ = h/(mv)`. Massive everyday objects have immeasurably small wavelengths, while electrons can have wavelengths comparable to atomic spacing. This makes electron diffraction observable.

## 25.6.2 Davisson–Germer experiment
Electrons scattered from a nickel crystal produced a diffraction pattern with intensity maxima. Diffraction is a wave behaviour, so the result confirmed de Broglie's matter-wave proposal. A crystal acts like a regular array of scattering planes; maxima occur when path differences satisfy the wave interference condition.

## 25.6.3 Electron microscope
An electron microscope uses accelerated electrons with short de Broglie wavelengths and electric/magnetic fields to focus them. Shorter wavelength permits finer resolution than visible-light microscopes. It requires a vacuum because electrons scatter from air molecules.

## 25.6.4 Role of the electron microscope
A TEM sends electrons through a thin sample to image internal structure; an SEM scans a surface and detects emitted/scattered electrons to map surface detail. Electron microscopes support cell, virus, crystal, material and industrial-defect studies. Images are often monochrome and may be colourized for presentation.

## 25.7 Uncertainty principle
Wave-like states cannot have perfectly definite position and momentum at the same time. The uncertainty relation quantifies this limit.

## 25.7.1 Heisenberg uncertainty principle
Position and momentum cannot both be known with arbitrarily small uncertainty: `Δx Δp ≥ ℏ/2 = h/(4π)`. This is a fundamental property of quantum states, not simply poor instruments. A narrow wave packet localised in position requires a broad range of wavelengths/momenta. An energy–time relation is often written `ΔE Δt ≥ ℏ/2`; interpret Δt as the relevant timescale, not as a second position-like observable.

**Worked example.** If `Δp = 1.0 × 10⁻²⁴ kg m s⁻¹`, then `Δx ≥ ℏ/(2Δp) = 1.055 × 10⁻³⁴/(2 × 10⁻²⁴) ≈ 5.28 × 10⁻¹¹ m`. This gives the smallest allowed position uncertainty for the stated momentum uncertainty.

## Chapter summary
Black-body spectra required quantized energy exchange. Photon energy depends on frequency; this explains threshold and stopping voltage in the photoelectric effect and the wavelength shift in Compton scattering. Matter waves explain electron diffraction and microscope resolution. Uncertainty limits simultaneous precision for complementary quantities.

## Formula sheet
| Quantity | Relationship | Units / use |
| --- | --- | --- |
| Photon energy/momentum | `E = hf = hc/λ`; `p = h/λ` | J, kg m s⁻¹ |
| Wien displacement | `λmaxT = 2.90 × 10⁻³ m K` | T in K |
| Stefan–Boltzmann | `P = σAT⁴` | W |
| Photoelectric equation | `hf = φ + Kmax`; `Kmax = eVₛ` | J or eV |
| Compton shift | `Δλ = h/(mₑc)(1 − cos θ)` | m |
| Pair threshold | `Emin = 2mₑc² = 1.022 MeV` | Photon near a nucleus |
| de Broglie wavelength | `λ = h/p = h/(mv)` | Non-relativistic p |
| Uncertainty | `ΔxΔp ≥ ℏ/2` | SI units |

## Common mistakes
- Using Celsius rather than kelvins in radiation laws.
- Assuming brighter light makes each emitted photoelectron more energetic; frequency controls maximum energy.
- Using photon energy `hf` without converting frequency/wavelength units.
- Adding a negative or too-small Compton shift; photon wavelength increases.
- Forgetting the 1.022 MeV rest-energy threshold for electron–positron creation.
- Claiming annihilation at rest produces one photon.
- Replacing `ℏ/2` by `h/2` in the standard uncertainty relation.

## NED entry-test focus
- Use `hc ≈ 1240 eV·nm` for quick photon-energy conversions.
- At threshold, `Kmax = 0`; `f₀ = φ/h`.
- Maximum Compton shift occurs at 180°; zero shift at 0°.
- For a fixed momentum, shorter de Broglie wavelength means larger momentum.
- Hotter black bodies emit more power and peak at shorter wavelength.
