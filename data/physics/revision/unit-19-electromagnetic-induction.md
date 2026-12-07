# Unit 19 — Electromagnetic Induction

**Class XII Physics · Sindh Textbook Board · Textbook pages 74–101**

This guide covers the important ideas, laws, equations, applications and numerical methods for revision and entrance-test practice. It follows the Unit 19 material currently in Study Desk and the topics studied in this conversation. Check the textbook and the latest NED admission material for any syllabus changes.

## 1. Electromagnetic induction

**Electromagnetic induction** is the production of an induced electromotive force (emf) in a circuit when the magnetic flux linked with it changes. If the circuit is closed, the induced emf can drive an induced current.

Flux linkage can change when:
- the magnetic field strength changes;
- the area of the coil inside the field changes;
- the angle between the field and the coil's normal changes;
- a magnet and coil move relative to one another;
- the coil rotates in a magnetic field.

A stationary coil in a steady magnetic field has constant flux, so it does not have a continuously induced emf. Relative motion is one way to change flux, but it is not essential: changing the field or coil orientation can also induce emf.

Magnetic flux through one turn is:

**Φ = BA cos θ**

For a coil of N identical turns, flux linkage is **NΦ**.

## 2. Faraday's laws of electromagnetic induction

### First law

Whenever the magnetic flux linked with a circuit changes, an emf is induced in the circuit. If the circuit is closed, an induced current flows.

### Second law

The magnitude of the induced emf is proportional to the rate of change of magnetic flux linkage:

**ε = −N ΔΦ/Δt**

For an instantaneous rate of change:

**ε = −N dΦ/dt**

The negative sign represents Lenz's law. For magnitude-only calculations, use |ε| = N|ΔΦ|/Δt.

The induced emf increases when:
- the number of turns N is increased;
- the flux changes by a greater amount;
- the same flux change occurs in a shorter time.

The unit of emf is volt (V), and magnetic flux is measured in weber (Wb).

## 3. Lenz's law and conservation of energy

**Lenz's law** states that the induced current flows in a direction such that the magnetic field produced by it opposes the change in magnetic flux that causes the induction.

It opposes the **change in flux**, not necessarily the external magnetic field itself. The correct direction depends on whether the flux through the coil is increasing or decreasing.

A useful way to apply the law:
1. Identify the external magnetic field through the coil.
2. Decide whether the flux is increasing or decreasing.
3. Determine the magnetic field the induced current must produce to oppose that change.
4. Use the coil's face polarity or a right-hand rule to determine current direction.

Examples:
- A north pole approaching a coil increases the flux. The near face of the coil becomes north to repel the approaching pole.
- A north pole moving away decreases the flux. The near face becomes south to attract the receding north pole and oppose the decrease.

Lenz's law is consistent with conservation of energy. The induced effect resists the change, so an external agent must do work to keep moving the magnet or changing the flux. That work is converted into electrical energy and other forms such as heat.

## 4. Motional emf

When a straight conductor moves through a magnetic field, magnetic force separates charges in the conductor. This produces a potential difference between its ends.

For a rod of length L moving with speed v perpendicular to a uniform field B, with the rod perpendicular to the motion:

**ε = BLv**

The formula applies to the stated perpendicular geometry. In a more general arrangement, use the component of motion that cuts the magnetic field and the effective conductor length perpendicular to the field and motion.

The induced emf is larger when:
- the magnetic field is stronger;
- the rod is longer;
- the rod moves faster.

If the rod moves parallel to the field, it does not cut magnetic field lines in this arrangement and the motional emf is zero.

### Fleming's right-hand rule

Use Fleming's right-hand rule to find the direction of induced current in a generator. Hold the thumb, first finger and second finger of the right hand mutually perpendicular:
- thumb: motion of the conductor;
- first finger: magnetic field (north to south);
- second finger: induced conventional current.

Do not confuse this with Fleming's left-hand rule, which is used for the motor effect.

## 5. Eddy currents

**Eddy currents** are circulating currents induced within the body of a bulk conductor when the magnetic flux through it changes. They form closed loops inside the material.

Their magnetic fields oppose the change that produces them, in accordance with Lenz's law. Because the conductor has resistance, eddy currents also produce heating (I²R loss).

Useful applications:
- induction heating and induction cookers;
- electromagnetic or eddy-current braking;
- damping in some measuring instruments;
- metal detection and certain inspection methods.

Unwanted effects:
- heating and energy loss in transformer cores, motors and generators;
- reduced efficiency of electrical machines.

### Reducing eddy-current losses

A solid iron core can support large circulating current loops. A laminated core is made from thin sheets of magnetic material insulated from one another. The insulation interrupts large current paths and increases their resistance, reducing eddy currents and heating. The sheets still provide a path for magnetic flux.

## 6. Self-induction and inductance

**Self-induction** occurs when a change in current in a coil changes its own magnetic field and flux linkage, inducing an emf in the same coil. The induced emf opposes the change in current.

**ε = −L dI/dt**

For a finite current change, the average emf magnitude is:

**|ε| = L |ΔI/Δt|**

Here L is the self-inductance, measured in henries (H). One henry is the inductance that produces an induced emf of one volt when current changes at one ampere per second.

**1 H = 1 V s A⁻¹ = 1 Wb A⁻¹**

For a long air-core solenoid:

**L = μ₀N²A/l**

where N is the number of turns, A is cross-sectional area and l is the solenoid length. This ideal expression assumes a long solenoid and an air/vacuum core.

A larger number of turns and a larger cross-sectional area increase inductance; a longer solenoid decreases it, for the same turns and core.

## 7. Energy stored in an inductor

Work must be done against the self-induced emf while current is being increased. The supplied energy is stored in the magnetic field of the inductor:

**U = ½LI²**

Here U is energy in joules, L is inductance in henries and I is current in amperes.

The energy depends on the square of current. If current doubles while L stays constant, stored energy becomes four times as large.

An ideal inductor does not continuously consume energy; it stores energy in its magnetic field and can return it to the circuit. A real coil also has resistance and therefore dissipates some energy as heat.

## 8. Mutual induction

**Mutual induction** occurs when a changing current in one coil produces a changing magnetic flux linked with a nearby second coil, inducing an emf in the second coil.

**ε₂ = −M dI₁/dt**

For a finite change:

**|ε₂| = M |ΔI₁/Δt|**

M is the mutual inductance, measured in henries (H). It depends on the number of turns, coil geometry, separation, orientation and magnetic coupling between the coils.

Mutual induction is the operating principle of a transformer. The changing current in the primary coil produces changing flux that links the secondary coil.

## 9. Transformer

A transformer is an electrical device that changes the magnitude of an alternating voltage using mutual induction. It has:
- a **primary coil**, connected to the AC input;
- a **secondary coil**, connected to the output;
- a shared magnetic core that links the changing flux.

### Working principle

Alternating current in the primary coil produces a changing magnetic field in the core. The changing flux links the secondary coil and induces an emf in it. The transformer transfers energy from the primary circuit to the secondary circuit through the changing magnetic field.

A transformer requires changing magnetic flux. With steady DC, there is only a brief change when the supply is switched on or off; after the transient, the flux is steady and no continuous secondary emf is induced. A conventional transformer must not be treated as a device for continuous steady-DC voltage conversion.

### Step-up and step-down transformers

For an ideal transformer:

**Vs/Vp = Ns/Np**

- Step-up: Ns > Np, so Vs > Vp.
- Step-down: Ns < Np, so Vs < Vp.
- Isolation transformer: equal turns ideally give equal primary and secondary voltage, while providing electrical isolation.

### Current and power relationship

For an ideal transformer, input power equals output power:

**VpIp = VsIs**

Therefore:

**Is/Ip = Np/Ns**

When voltage is stepped up, current is stepped down by the same ratio. When voltage is stepped down, current is stepped up.

### Why high voltage is used in power transmission

For a given transmitted power P = VI, increasing voltage reduces current. Power lost as heating in transmission wires is:

**P_loss = I²R**

Lower current therefore reduces resistive heating losses for the same transmitted power and cable resistance. Transformers raise voltage for transmission and lower it again for safe distribution and use.

### Transformer losses and efficiency

A real transformer is not perfectly efficient. Important losses include:

- **Copper loss:** heating in primary and secondary windings due to their resistance (I²R).
- **Eddy-current loss:** circulating currents in the core produce heat; reduced by lamination.
- **Hysteresis loss:** energy is dissipated as the core is repeatedly magnetized and demagnetized; reduced by using suitable soft magnetic core material.
- **Flux leakage:** not all primary flux links the secondary coil.

Efficiency is:

**η = (P_out/P_in) × 100%**

For an ideal transformer, efficiency is 100%. Real transformers have efficiency below 100%.

## 10. AC generator

An AC generator converts mechanical energy into electrical energy by electromagnetic induction. A coil rotates in a magnetic field, causing the magnetic flux through it to change continuously.

For a coil with N turns and area A rotating at angular speed ω in a uniform magnetic field B:

**Φ = BA cos(ωt)** for one turn, when the angle is measured from the field to the coil's normal.

Using Faraday's law:

**e = NBAω sin(ωt)**

The peak emf is:

**E₀ = NBAω**

The instantaneous emf is:

**e = E₀ sin(ωt)**

The phase depends on the chosen starting position of the coil. The key point is that the emf alternates as the coil rotates.

The peak emf increases with:
- number of turns N;
- magnetic field strength B;
- coil area A;
- angular speed ω.

### Slip rings and brushes

Slip rings are attached to the rotating coil and maintain electrical contact with the external circuit through stationary carbon brushes. They allow the coil to rotate while delivering alternating emf to the external circuit.

The generator obeys conservation of energy: mechanical work is supplied to rotate the coil, and electrical energy is delivered to the circuit.

## 11. AC motor and back emf

An electric motor converts electrical energy into mechanical energy. A current-carrying coil in a magnetic field experiences torque and rotates. In an AC motor, the supply and motor design produce a torque that keeps the rotor turning.

As the motor rotates, its coil also experiences changing magnetic flux and an induced emf. This induced emf opposes the applied voltage and is called **back emf**.

- At startup, the motor is stationary, so back emf is initially very small.
- The current can therefore be large at startup, limited mainly by the winding resistance and circuit conditions.
- As the motor speeds up, back emf increases and reduces the current.
- If the motor is heavily loaded and slows down, back emf decreases and the current rises.

Back emf is not a separate supply; it is an induced emf caused by the motor's rotation.

## 12. Important comparisons

| Concept | Meaning |
|---|---|
| Faraday's law | Gives the magnitude of induced emf from rate of change of flux linkage |
| Lenz's law | Gives the direction of induced effect |
| Self-induction | Changing current induces emf in the same coil |
| Mutual induction | Changing current in one coil induces emf in another coil |
| Motional emf | Potential difference caused by a conductor moving through a magnetic field |
| Eddy currents | Circulating currents induced inside a bulk conductor |
| Transformer | Uses mutual induction to change AC voltage |
| AC generator | Converts mechanical energy into electrical energy |
| AC motor | Converts electrical energy into mechanical energy |
| Back emf | Induced emf in a motor that opposes the applied voltage |

## 13. Solved numerical examples

### Example 1 — Faraday's law

A 100-turn coil experiences a change in flux per turn from 0.040 Wb to 0.010 Wb in 0.20 s. Find the average induced emf magnitude.

Given: N = 100, |ΔΦ| = 0.030 Wb, Δt = 0.20 s.

|ε| = N|ΔΦ|/Δt  
|ε| = 100 × 0.030/0.20  
**|ε| = 15 V**

### Example 2 — Motional emf

A 0.40 m rod moves at 5.0 m s⁻¹ perpendicular to a 0.30 T field. Find the induced emf.

ε = BLv  
ε = 0.30 × 0.40 × 5.0  
**ε = 0.60 V**

### Example 3 — Self-induced emf

An inductor of 0.80 H has its current changed from 1.0 A to 5.0 A in 0.20 s. Find the average induced emf magnitude.

|ΔI/Δt| = (5.0 − 1.0)/0.20 = 20 A s⁻¹

|ε| = L|ΔI/Δt|  
|ε| = 0.80 × 20  
**|ε| = 16 V**

### Example 4 — Energy stored in an inductor

An inductor of 0.50 H carries a current of 4.0 A. Find the stored energy.

U = ½LI²  
U = ½ × 0.50 × 4.0²  
U = 0.25 × 16  
**U = 4.0 J**

### Example 5 — Transformer voltage

An ideal transformer has 500 primary turns and 100 secondary turns. The primary voltage is 220 V. Find the secondary voltage.

Vs/Vp = Ns/Np

Vs = 220 × 100/500  
**Vs = 44 V**

It is a step-down transformer because the secondary has fewer turns and a lower voltage.

### Example 6 — Transformer current

An ideal transformer receives 220 V at 2.0 A and supplies 55 V. Find the secondary current.

VpIp = VsIs

Is = VpIp/Vs  
Is = (220 × 2.0)/55  
**Is = 8.0 A**

The output voltage is one-quarter of the input voltage, so the output current is four times the input current in an ideal transformer.

### Example 7 — AC generator peak emf

A 200-turn coil of area 0.010 m² rotates at 50 rad s⁻¹ in a 0.40 T field. Find its peak emf.

E₀ = NBAω  
E₀ = 200 × 0.40 × 0.010 × 50  
**E₀ = 40 V**

## 14. Board-style short questions

1. **Define electromagnetic induction.**  
   Electromagnetic induction is the production of an induced emf in a circuit due to a change in magnetic flux linked with it. If the circuit is closed, the induced emf can produce an induced current.

2. **State Faraday's laws of electromagnetic induction.**  
   Faraday's first law states that an emf is induced whenever the magnetic flux linked with a circuit changes. The second law states that the magnitude of induced emf is proportional to the rate of change of flux linkage, ε = −NΔΦ/Δt.

3. **State Lenz's law.**  
   Lenz's law states that the induced current flows in a direction such that the magnetic field produced by it opposes the change in magnetic flux that causes the induction.

4. **Why is there a negative sign in Faraday's law?**  
   The negative sign represents Lenz's law. It shows that the induced emf acts in a direction that opposes the change in flux responsible for producing it.

5. **What is motional emf?**  
   Motional emf is the potential difference produced across a conductor when it moves through a magnetic field and separates charges. For perpendicular geometry, ε = BLv.

6. **What are eddy currents?**  
   Eddy currents are circulating currents induced inside a bulk conductor when the magnetic flux through it changes. They produce opposing magnetic effects and may heat the conductor.

7. **Why are transformer cores laminated?**  
   A laminated core is made of thin insulated sheets. The insulation interrupts large circulating current paths, increasing their resistance and reducing eddy-current heating and energy loss.

8. **Define self-induction.**  
   Self-induction is the phenomenon in which a changing current in a coil changes its own flux and induces an emf in the same coil. The induced emf opposes the change in current.

9. **Define mutual induction.**  
   Mutual induction is the phenomenon in which a changing current in one coil changes the magnetic flux linked with a nearby second coil and induces an emf in that second coil.

10. **What is the SI unit of inductance?**  
    The SI unit of self-inductance and mutual inductance is the henry (H). One henry produces an induced emf of one volt when current changes at one ampere per second.

11. **Why does a transformer not operate continuously on steady DC?**  
    A transformer needs changing magnetic flux to induce emf in its secondary coil. Steady DC produces steady flux after the switching transient, so no continuous secondary emf is induced.

12. **What is back emf in a motor?**  
    Back emf is the induced emf produced in a rotating motor coil. It opposes the applied voltage and increases as the motor speed increases.

## 15. Board-style long questions

### Long question 1 — State and explain Faraday's laws and Lenz's law

Electromagnetic induction is the production of emf when magnetic flux linked with a circuit changes.

Faraday's first law states that whenever the magnetic flux linked with a circuit changes, an emf is induced. If the circuit is closed, an induced current flows.

Faraday's second law states that the induced emf is proportional to the rate of change of magnetic flux linkage. For a coil of N turns:

**ε = −NΔΦ/Δt**

Lenz's law determines the direction of induced current. It states that the induced current produces a magnetic field that opposes the change in flux that caused it. The negative sign in Faraday's equation represents this law. It agrees with conservation of energy because work must be supplied to maintain the change in flux.

### Long question 2 — Explain self-induction and energy stored in an inductor

When current through a coil changes, its magnetic field and flux linkage also change. This changing flux induces an emf in the same coil. This phenomenon is called self-induction. The induced emf opposes the change in current:

**ε = −L dI/dt**

L is the self-inductance of the coil and its SI unit is henry. When current is increased, work is done against the induced emf. This energy is stored in the magnetic field of the inductor:

**U = ½LI²**

Thus, an inductor stores energy in its magnetic field and can return that energy to the circuit.

### Long question 3 — Explain the construction and working of a transformer

A transformer consists of two insulated coils wound on a common magnetic core. The input coil is called the primary and the output coil is called the secondary.

When alternating current flows in the primary, it produces changing magnetic flux in the core. This changing flux links the secondary coil and induces an alternating emf in it by mutual induction.

For an ideal transformer:

**Vs/Vp = Ns/Np**

If the secondary has more turns, the transformer is step-up; if it has fewer turns, it is step-down. Ideal power is conserved:

**VpIp = VsIs**

Real transformers have copper, eddy-current, hysteresis and flux-leakage losses. Laminating the core reduces eddy-current loss. Transformers are used in power transmission and distribution.

### Long question 4 — Explain the construction and working of an AC generator

An AC generator consists of a coil that rotates in a magnetic field, slip rings and carbon brushes. When the coil rotates, the angle between its normal and the magnetic field changes, so the magnetic flux through it changes continuously.

According to Faraday's law, an emf is induced in the coil. For a coil with N turns and area A rotating at angular speed ω in field B:

**e = NBAω sin(ωt)**

The peak emf is **E₀ = NBAω**. The direction of emf reverses after every half rotation, so the output is alternating. Slip rings and brushes connect the rotating coil to the external circuit. The generator converts mechanical energy into electrical energy.

## 16. Common mistakes to avoid

- Saying induction occurs only when a magnet moves; any change in linked flux can induce emf.
- Saying Lenz's law opposes the external magnetic field instead of the change in flux.
- Forgetting the number of turns N in Faraday's law.
- Confusing flux through one turn with flux linkage NΦ.
- Using ε = BLv without checking the perpendicular geometry.
- Confusing Fleming's right-hand generator rule with the left-hand motor rule.
- Treating eddy currents as always harmful; they also have useful applications.
- Confusing self-induction with mutual induction.
- Using transformer turns ratio upside down.
- Assuming voltage and current both increase in a step-up ideal transformer.
- Assuming a transformer continuously converts steady DC.
- Confusing an AC generator with an AC motor.
- Forgetting that back emf opposes the applied voltage.

## 17. Quick revision checklist

You should be able to:
- Explain what changes in order to induce emf.
- State Faraday's laws and use the average and instantaneous forms.
- Apply Lenz's law to increasing and decreasing flux.
- Explain the energy-conservation reason for Lenz's law.
- Calculate motional emf and use Fleming's right-hand rule.
- Explain eddy currents, their applications, losses and reduction by lamination.
- Define self-inductance and mutual inductance and use their equations.
- Calculate energy stored in an inductor.
- Explain transformer operation, turns ratio, current ratio, losses and efficiency.
- Explain an AC generator and calculate its peak emf.
- Explain motor action and back emf.
