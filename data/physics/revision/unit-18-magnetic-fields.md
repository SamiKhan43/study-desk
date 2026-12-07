# Unit 18 — Magnetic Fields (Electromagnetism)

**Class XII Physics · Sindh Textbook Board · Textbook pages 54–73**

This guide combines the important ideas, equations, applications and numerical methods for revision and entrance-test practice. It follows the topics already present in the Study Desk Physics bank. Check the textbook and the latest NED admission material for any syllabus changes.

## 1. Magnetic field and magnetic field lines

A **magnetic field** is the region around a magnet, a current-carrying conductor or a moving charge in which another magnet, current or moving charge experiences a magnetic force. Magnetic field is a vector quantity. Its symbol is **B** and its SI unit is the **tesla (T)**.

The direction of the magnetic field at a point is the direction in which the north pole of a small compass needle points. Outside a bar magnet, field lines go from north to south; inside the magnet, they return from south to north, forming closed curves.

Important properties of magnetic field lines:

- The tangent to a field line gives the field direction at that point.
- Closer lines represent a stronger magnetic field.
- Magnetic field lines never cross; otherwise the field would have two directions at one point.
- The lines form continuous closed loops.
- Around a long straight current-carrying wire, the field lines are concentric circles.

### Right-hand grip rule

Hold a straight current-carrying conductor in the right hand. Point the thumb in the direction of **conventional current**. The curled fingers show the direction of the magnetic field around the wire. Conventional current is opposite to electron drift.

### Magnetic flux density

For a straight conductor of length L carrying current I perpendicular to a uniform field B, the force is F = BIL. Therefore:

**B = F / (IL)**

One tesla is the field that produces a force of one newton on a one-metre wire carrying one ampere at right angles to the field.

**1 T = 1 N A⁻¹ m⁻¹**

A current balance can determine B by measuring the magnetic force on a wire of known length and current. If the wire is not perpendicular to the field, use the full sine formula.

## 2. Force on a current-carrying conductor

A current is a flow of moving charges. In a magnetic field, the moving charges experience magnetic forces, and these forces act on the conductor.

**F = BIL sin θ**

Here:
- F = magnetic force in newtons (N)
- B = magnetic flux density in teslas (T)
- I = current in amperes (A)
- L = length of conductor inside the field in metres (m)
- θ = angle between the conventional current direction and magnetic field

Special cases:
- θ = 90°: force is maximum, F = BIL.
- θ = 0° or 180°: force is zero.
- At any other angle, only the perpendicular component contributes.

**Direction:** Fleming's left-hand rule is used for the motor effect. Hold the thumb, first finger and second finger of the left hand mutually perpendicular. First finger shows magnetic field, second finger conventional current, and thumb force or motion. Use the rule only after identifying the field and conventional-current directions.

## 3. Force on a moving charged particle

A charge q moving with velocity v in a magnetic field experiences:

**F = |q|vB sin θ**

The angle θ is between the velocity and magnetic field. The force is perpendicular to both the velocity and the field.

- Motion parallel or antiparallel to B: force is zero.
- Motion perpendicular to B: force is maximum.
- For a negative charge, the force direction is opposite to the direction obtained for a positive charge.
- A magnetic force does no work on a moving charge because it is perpendicular to the instantaneous displacement. It changes the direction of velocity, not the speed or kinetic energy, in a magnetic field alone.

### Circular motion in a uniform magnetic field

When a charged particle enters a uniform magnetic field at right angles to its velocity, the magnetic force acts as the centripetal force:

|q|vB = mv²/r

Therefore:

**r = mv / (|q|B)**

The time period and frequency are:

**T = 2πm / (|q|B)**  
**f = |q|B / (2πm)**

For a fixed particle and field, the radius increases with speed and mass, and decreases with the magnitude of charge and field strength.

If a particle enters at an angle other than 90°, resolve its velocity into:
- perpendicular component: produces circular motion;
- parallel component: remains unchanged.

The combined path is helical. Do not use the circular-radius formula with total speed unless the velocity is perpendicular to B.

## 4. Magnetic field due to electric current

### Long straight conductor

For a long straight wire in air or vacuum:

**B = μ₀I / (2πr)**

where r is the perpendicular distance from the wire and μ₀ = 4π × 10⁻⁷ T m A⁻¹.

Consequences:
- B is directly proportional to current I.
- B is inversely proportional to distance r.
- Doubling current doubles B.
- Doubling distance halves B.

For several long wires, calculate each field and combine them as vectors. Do not simply add magnitudes when directions differ.

### Ampere's circuital law

The line integral of magnetic field around a closed path equals μ₀ times the net current enclosed:

**∮ B · dl = μ₀ I(enclosed)**

The law is especially useful when the field has symmetry, such as a long straight wire, a long solenoid or a toroid. The enclosed current is the net current passing through the surface bounded by the chosen path; currents outside the path are not included in I(enclosed).

### Long solenoid

A solenoid is a long cylindrical coil containing many closely spaced turns. For an ideal long solenoid, the field inside is approximately uniform and the external field is comparatively weak:

**B = μ₀nI = μ₀(N/L)I**

Here n = N/L is the number of turns per metre. Increasing current or turns per unit length increases the internal field.

### Toroid

A toroid is a solenoid bent into a closed ring. For an ideal toroid, the field is mainly confined inside its core:

**B = μ₀NI / (2πr)**

Here N is the total number of turns and r is the mean radius of the circular path inside the core. The field varies with 1/r.

## 5. Magnetic flux

Magnetic flux measures how much magnetic field passes through a surface. For a uniform field through a flat surface:

**Φ = BA cos θ**

- Φ = magnetic flux in webers (Wb)
- B = magnetic flux density in teslas (T)
- A = area in square metres (m²)
- θ = angle between B and the **normal (perpendicular line)** to the surface

The area vector is perpendicular to the surface. This angle definition is important.

Special cases:
- Field perpendicular to the surface: θ = 0°, so Φ = BA (maximum magnitude).
- Field parallel to the surface: θ = 90°, so Φ = 0.
- If the angle is given between B and the plane of the surface, convert it to the angle with the normal before using the cosine formula.

**1 Wb = 1 T m²**

Flux is a scalar quantity. Its sign depends on the chosen direction of the surface normal.

## 6. Crossed-field velocity selector

When electric and magnetic fields are perpendicular to each other and to the particle's velocity, the electric and magnetic forces can oppose one another. For an undeflected particle:

|q|E = |q|vB

Therefore:

**v = E/B**

Only particles with this selected speed pass straight through the region. Particles with different speeds are deflected. Use consistent units: E in V m⁻¹ and B in T gives v in m s⁻¹.

## 7. Cathode-ray tube and charge-to-mass ratio

A cathode-ray tube (CRT) produces an electron beam. An electric potential difference accelerates electrons, and electric or magnetic fields can deflect the beam. In a uniform magnetic field perpendicular to the electron velocity, the beam follows a circular arc.

The magnetic force supplies centripetal force:

**evB = mv²/r**, so **e/m = v/(Br)**.

If electrons are accelerated from rest through potential difference V, the gained kinetic energy is eV:

**eV = ½mv²**

Combining the equations gives:

**e/m = 2V / (B²r²)**

This relation assumes non-relativistic electrons and a uniform magnetic field perpendicular to their velocity.

## 8. Torque on a current-carrying coil

A current-carrying rectangular coil in a magnetic field experiences forces on its sides. The forces form a couple and produce a turning effect called **torque**.

**τ = NIAB sin θ**

- τ = torque in newton-metres (N m)
- N = number of turns
- I = current (A)
- A = area of one turn (m²)
- B = magnetic flux density (T)
- θ = angle between the coil's **normal** and B

Maximum torque occurs when the coil's normal is perpendicular to B (θ = 90°). Torque is zero when the normal is parallel to B (θ = 0°). Be careful: some diagrams describe the angle between the plane of the coil and B, which is the complementary angle.

The magnetic dipole moment of the coil is:

**μ = NIA**

and the torque can be written as **τ = μB sin θ**.

## 9. Moving-coil galvanometer

A moving-coil galvanometer detects small electric currents. A current-carrying coil in a magnetic field experiences torque, causing the coil and attached pointer to deflect. In a radial magnetic field, the deflecting torque is proportional to current, so the deflection can be calibrated to measure current.

A galvanometer has:
- a sensitive coil with resistance Rg;
- a small full-scale deflection current Ig;
- a pointer or scale to show deflection;
- a restoring arrangement that balances the magnetic torque.

### Converting a galvanometer into an ammeter

An ammeter measures current and is connected **in series**. To measure a current larger than Ig, connect a small resistance called a **shunt** in parallel with the galvanometer. Most of the current passes through the shunt.

**S = Ig Rg / (I − Ig)**

Here I is the required full-scale ammeter current. The ammeter has low effective resistance so it causes little change in circuit current.

### Converting a galvanometer into a voltmeter

A voltmeter measures potential difference and is connected **in parallel** across the component. Connect a large resistance in series with the galvanometer to limit the current.

**R = V/Ig − Rg**

Here V is the required full-scale voltage range. A voltmeter has high effective resistance so it draws very little current from the circuit.

## 10. Important comparisons

| Quantity/device | Key point |
|---|---|
| Magnetic field B | Vector; SI unit tesla (T) |
| Magnetic flux Φ | Scalar; SI unit weber (Wb) |
| Galvanometer | Detects small current |
| Ammeter | Series connection; low resistance |
| Voltmeter | Parallel connection; high resistance |
| Motor rule | Fleming's left-hand rule |
| Straight-wire field direction | Right-hand grip rule |
| Force on a moving charge | Depends on angle between v and B |
| Flux through a surface | Angle is measured from the surface normal |

## 11. Solved numerical examples

### Example 1 — Force on a wire

A 0.30 m wire carries 4.0 A at right angles to a 0.20 T field. Find the force.

Given: B = 0.20 T, I = 4.0 A, L = 0.30 m, θ = 90°.

F = BIL sin θ  
F = 0.20 × 4.0 × 0.30 × 1  
**F = 0.24 N**

### Example 2 — Magnetic field around a straight wire

A long wire carries 5.0 A. Find B at 0.05 m from it. Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.

B = μ₀I/(2πr)  
B = (4π × 10⁻⁷ × 5.0)/(2π × 0.05)  
**B = 2.0 × 10⁻⁵ T**

### Example 3 — Magnetic flux

A flat coil has area 0.040 m² in a 0.50 T field. The field makes an angle of 60° with the surface normal. Find flux.

Φ = BA cos θ  
Φ = 0.50 × 0.040 × cos 60°  
Φ = 0.50 × 0.040 × 0.5  
**Φ = 0.010 Wb**

### Example 4 — Circular path of a proton

A proton moves at 3.0 × 10⁶ m s⁻¹ perpendicular to a 0.50 T field. Use m = 1.67 × 10⁻²⁷ kg and q = 1.60 × 10⁻¹⁹ C.

r = mv/(qB)  
r = (1.67 × 10⁻²⁷ × 3.0 × 10⁶)/(1.60 × 10⁻¹⁹ × 0.50)  
**r ≈ 0.0626 m = 6.26 cm**

### Example 5 — Galvanometer shunt

A galvanometer has Rg = 50 Ω and Ig = 2 mA. Find the shunt needed to make a 1 A ammeter.

Convert Ig = 0.002 A.

S = IgRg/(I − Ig)  
S = (0.002 × 50)/(1 − 0.002)  
S = 0.1/0.998  
**S ≈ 0.100 Ω**

## 12. Board-style short questions

1. **Define magnetic field and magnetic flux density.**  
   A magnetic field is the region in which a magnet, current or moving charge experiences a magnetic force. Magnetic flux density is the force per unit current per unit length on a straight conductor placed perpendicular to the field. Its SI unit is tesla.

2. **State the right-hand grip rule.**  
   If a straight current-carrying wire is held in the right hand with the thumb pointing in the direction of conventional current, the curled fingers show the direction of the magnetic field around the wire.

3. **Why do magnetic field lines never intersect?**  
   The tangent to a field line gives the magnetic field direction. If two lines intersected, the field would have two different directions at the same point, which is impossible.

4. **When is the force on a current-carrying conductor maximum and minimum?**  
   From F = BIL sin θ, force is maximum when the conductor is perpendicular to the field (θ = 90°). It is zero when the conductor is parallel or antiparallel to the field (θ = 0° or 180°).

5. **Why does a magnetic field not change the speed of a charged particle?**  
   The magnetic force is always perpendicular to the particle's velocity. Therefore it does no work and changes only the direction of motion, not the speed or kinetic energy.

6. **What is magnetic flux? State its SI unit.**  
   Magnetic flux is a measure of the magnetic field passing through a surface. For a uniform field, Φ = BA cos θ, where θ is measured from the surface normal. Its SI unit is weber.

7. **What is a velocity selector?**  
   A velocity selector uses perpendicular electric and magnetic fields. Particles pass without deflection when electric and magnetic forces balance, giving v = E/B.

8. **What is the function of a galvanometer?**  
   A galvanometer detects small electric currents. Current in its coil produces magnetic torque and a pointer deflection that indicates the current.

9. **How is a galvanometer converted into an ammeter?**  
   A low resistance called a shunt is connected in parallel with the galvanometer. It carries most of the current and protects the sensitive coil. The ammeter is connected in series.

10. **How is a galvanometer converted into a voltmeter?**  
    A high resistance is connected in series with the galvanometer. It limits the current through the coil. The voltmeter is connected in parallel across the component.

## 13. Board-style long questions

### Long question 1 — Derive the force on a current-carrying conductor in a magnetic field

A current-carrying conductor contains moving charges. Each charge experiences a magnetic force in the external field. The combined force on all moving charges in a conductor segment gives the force on the wire.

For a straight conductor of length L carrying current I in a uniform magnetic field B, the magnitude of the force is:

**F = BIL sin θ**

where θ is the angle between the current and the magnetic field. When the wire is perpendicular to the field, sin 90° = 1 and F = BIL. When it is parallel, sin 0° = 0 and no magnetic force acts along the conductor. The direction is found using Fleming's left-hand rule.

### Long question 2 — Explain the motion of a charged particle in a uniform magnetic field

When a charged particle enters a uniform magnetic field with velocity perpendicular to the field, it experiences a force F = |q|vB. This force is always perpendicular to velocity and acts as the centripetal force. Therefore:

|q|vB = mv²/r

Rearranging:

**r = mv/(|q|B)**

The particle follows a circular path. Its speed and kinetic energy remain constant because the magnetic force does no work. If the velocity has a component parallel to the field, that component remains unchanged while the perpendicular component produces circular motion; the resulting path is helical.

### Long question 3 — Explain a moving-coil galvanometer and its conversion into ammeter and voltmeter

A moving-coil galvanometer detects small current through the deflection of a current-carrying coil in a magnetic field. Its coil has resistance Rg and full-scale current Ig.

For an ammeter, a low shunt S is connected in parallel. The voltage across the galvanometer and shunt is equal:

IgRg = (I − Ig)S

Therefore:

**S = IgRg/(I − Ig)**

The ammeter is connected in series and has low resistance.

For a voltmeter, a high resistance R is connected in series. At full-scale voltage V:

V = Ig(Rg + R)

Therefore:

**R = V/Ig − Rg**

The voltmeter is connected in parallel and has high resistance.

## 14. Common mistakes to avoid

- Using electron flow instead of conventional current when applying the right-hand grip rule or Fleming's rules.
- Using cos θ in the force formula; force uses sin θ.
- Measuring the flux angle from the plane instead of the normal.
- Forgetting to reverse the magnetic-force direction for a negative charge.
- Assuming a magnetic field changes a particle's speed.
- Using total speed in the circular-radius formula when the particle enters at an angle.
- Adding magnetic field magnitudes without considering their directions.
- Connecting an ammeter in parallel or a voltmeter in series.
- Confusing a galvanometer's resistance with the added shunt or series resistance.

## 15. Quick revision checklist

You should be able to:
- State the properties and direction of magnetic field lines.
- Apply the right-hand grip rule and Fleming's left-hand rule.
- Solve F = BIL sin θ and F = |q|vB sin θ problems.
- Explain circular and helical motion of charged particles.
- Use the straight-wire, solenoid and toroid field equations.
- State Ampere's circuital law and identify enclosed current.
- Calculate magnetic flux with the correct angle.
- Explain the velocity selector and CRT beam deflection.
- Calculate torque on a coil.
- Explain galvanometer operation and derive the ammeter and voltmeter conversion equations.
