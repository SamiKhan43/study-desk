# Unit 24 — Relativity

## Chapter introduction
Velocity is measured relative to an observer. At everyday speeds, Galileo's rules describe how positions and times transform between observers. Near the speed of light, experiments show that all inertial observers measure the same vacuum light speed, so space and time cannot remain absolute. Special relativity explains this change; general relativity extends the picture to gravity.

## Learning objectives
- Use reference frames and relative velocity; distinguish inertial and accelerating frames.
- Apply Galilean and Lorentz transformations in their appropriate speed ranges.
- Explain simultaneity, time dilation, length contraction, relativistic energy and the speed limit.
- Describe the equivalence principle, curved spacetime, GPS timing and gravitational effects.

## 24.1–24.1.1 Reference frames and relative motion
A **reference frame** is a coordinate system and clock used to record where and when events happen. Motion is relative to that frame. If two objects travel in the same direction, their relative speed is the difference of their speeds; if they approach in opposite directions, it is the sum (provided a common direction convention is used).

**Example.** A bus moves east at 15 m/s and a passenger throws a ball east at 8 m/s relative to the bus. A ground observer measures 23 m/s east. Thrown west at 8 m/s, its ground speed is 7 m/s east. These are Galilean results because the speeds are tiny compared with light speed.

## 24.1.2 Inertial and non-inertial frames
An inertial frame is at rest or moves at constant velocity; Newton's first law holds there without adding fictitious forces. An accelerating or rotating frame is non-inertial. Objects can appear to accelerate in it even when no corresponding real force is acting, so fictitious forces are introduced to describe motion in that frame. A passenger feels pushed sideways in a turning car because the car's frame is accelerating.

## 24.1.3 Galilean transformation
For frames S and S′ where S′ moves at constant speed `u` along x, classical mechanics uses `x′ = x − ut`, `y′ = y`, `z′ = z`, and `t′ = t`. Velocities add as `v = v′ + u`. This assumes time is the same in both frames and works when speeds are much smaller than `c`; it would incorrectly predict different measured light speeds.

## 24.2 Special theory of relativity
Special relativity describes how inertial observers compare measurements of space, time, energy and momentum when the speed of light is the same in every inertial frame.

## 24.2.1 Special-relativity postulates and Lorentz transformation
Special relativity rests on two postulates: physical laws have the same form in all inertial frames, and every inertial observer measures vacuum light speed `c ≈ 3.00 × 10⁸ m/s`, independent of source or observer motion. Lorentz transformations replace Galilean transformations:

`x′ = γ(x − vt)`, `t′ = γ(t − vx/c²)`, `y′ = y`, `z′ = z`, where `γ = 1/√(1 − v²/c²)`.

The Lorentz factor `γ` is dimensionless and at least 1 for `0 ≤ v < c`. When `v` is small compared with `c`, γ is nearly 1 and classical results are recovered.

## 24.2.2 Space and time are relative
The constancy of light speed means space and time measurements are not absolute. Two events simultaneous in one frame need not be simultaneous in another moving frame. In the train-and-lightning example, a platform observer halfway between two strikes can receive both flashes together. A train observer moves toward one flash and away from the other, so the arrivals differ; after accounting for the invariant light speed, the observers disagree about which events occurred simultaneously.

## 24.2.3 Consequences of special relativity
The **proper time** `Δτ` is the interval measured by a clock present at both events. An observer who sees that clock moving measures `Δt = γΔτ`, a longer interval. A moving clock is not locally slow in its own rest frame; the comparison is between frames.

**Worked example.** A particle's proper lifetime is 4.0 μs and it moves at `0.60c`. Here `γ = 1/√(1 − 0.60²) = 1.25`; the laboratory interval is `Δt = 1.25 × 4.0 = 5.0 μs`. Time dilation applies because the particle's clock is moving relative to the laboratory.

The **proper length** `L₀` is measured in the object's rest frame. An observer who sees it move parallel to its length measures `L = L₀/γ = L₀√(1 − v²/c²)`. Only the direction of motion contracts; transverse dimensions do not. Length measurements require recording both endpoints simultaneously in the observer's frame.

**Worked example.** A 100 m spacecraft passes at `0.60c`. `L = 100/1.25 = 80 m`. Use proper length as the starting value because 100 m is measured in the spacecraft's rest frame.

### Relativistic mass and energy
The textbook uses velocity-dependent relativistic mass `m = γm₀`, where `m₀` is rest mass. Many modern courses instead keep mass invariant and use total energy `E = γm₀c²`; both conventions give the same physical predictions when used consistently. Rest energy is `E₀ = m₀c²`, total energy is `E = γm₀c²`, and kinetic energy is `K = (γ − 1)m₀c²`.

Momentum is `p = γm₀v`; together energy and momentum satisfy `E² = (pc)² + (m₀c²)²`. At low speeds, relativistic kinetic energy approaches the classical `½m₀v²`.

## 24.2.4 Maximum velocity of a particle
As `v` approaches `c`, γ grows without bound. A massive object would require unbounded energy to reach c, so it cannot attain or exceed light speed. Time dilation can make a long journey's elapsed time differ between travellers and Earth; length contraction changes the measured distance along the travel direction. Neither effect lets signals or massive objects exceed c.

## 24.2.5 Relativistic effects in space travel
Travellers and observers on Earth can measure different elapsed times for the same journey; a sufficiently fast spacecraft's elapsed time is shorter. Length contraction in the travel direction also changes the distance measured in the spacecraft frame. These effects become important only when speed is a substantial fraction of c. They do not remove the enormous energy requirement for accelerating a massive spacecraft.

## 24.2.6 NAVSTAR/GPS timing
GPS receivers infer position from signal travel times, so satellite clocks must be synchronised accurately. Satellite motion causes a special-relativistic clock shift; the difference in gravitational potential causes a general-relativistic shift in the opposite direction. Both corrections are built into the system. If omitted, clock errors accumulate into large positioning errors. The textbook's qualitative point is that relativity is a working engineering correction, not merely an abstract theory.

## 24.3 General relativity and gravity as curved spacetime
General relativity extends the description to accelerating frames and gravity. The **equivalence principle** says that, in a small closed laboratory, the effects of gravity and acceleration can be locally indistinguishable. Mass and energy curve spacetime; freely falling objects follow the natural paths (geodesics) in that curved geometry. Newtonian gravity remains an excellent approximation for weak fields and ordinary speeds.

The theory predicts gravitational time dilation/redshift, bending of light (gravitational lensing), and black holes where escape requires more than light speed. The rubber-sheet picture is a useful analogy for curvature, not a literal two-dimensional surface. The chapter also notes cosmological expansion as a consequence studied using general relativity.

## Chapter summary
Classical transformations assume universal time; Lorentz transformations preserve the same light speed. Moving clocks have dilated intervals and moving lengths contract along motion. The Lorentz factor controls both effects and the growth of relativistic energy. General relativity describes gravity through spacetime geometry and explains measurable effects such as GPS clock corrections.

## Formula sheet
| Quantity | Relationship | Units / use |
| --- | --- | --- |
| Light speed | `c ≈ 3.00 × 10⁸ m s⁻¹` | Vacuum |
| Lorentz factor | `γ = 1/√(1 − v²/c²)` | Dimensionless; `v < c` |
| Time dilation | `Δt = γΔτ` | `Δτ` is proper time |
| Length contraction | `L = L₀/γ` | `L₀` is proper length |
| Relativistic energy | `E = γm₀c²`; `K = (γ − 1)m₀c²` | J |
| Energy-momentum | `E² = (pc)² + (m₀c²)²` | J² |
| Galilean velocity | `v = v′ + u` | Low-speed limit |

## Common mistakes
- Using Galilean velocity addition for light or relativistic speeds.
- Reversing proper and dilated time: the moving clock's rest-frame interval is the shorter proper interval.
- Contracting dimensions perpendicular to motion.
- Using a moving object's length without defining the observer's frame and simultaneity.
- Substituting `v = c` into γ; for massive objects γ is undefined at c and diverges as speed approaches c.
- Mixing invariant rest mass with the textbook's older velocity-dependent mass without stating the convention.

## NED entry-test focus
- At `v = 0`, γ = 1; as `v` approaches c, γ increases without limit.
- Apply the same γ to time dilation and length contraction, but note one multiplies and the other divides.
- `0.6c` gives γ = 1.25; `0.8c` gives γ = 5/3.
- Identify proper time/length from the frame in which the clock/object is at rest.
- Special relativity applies to inertial frames; general relativity includes gravity and acceleration.
