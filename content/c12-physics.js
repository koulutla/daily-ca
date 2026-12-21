/* Daily CA per-book content — loaded on demand by loadBook(). Prefix/point IDs must never change. */
window.BOOK_CONTENT=window.BOOK_CONTENT||{};
window.BOOK_CONTENT["c12-physics"]={
 "id": "c12-physics",
 "cls": "Class 12",
 "subject": "Physics",
 "title": "Physics Part 1 + Part 2",
 "edition": "foundation",
 "prefix": "c12-physics",
 "si": 0,
 "cat": "SCIENCE",
 "color": "#1565c0",
 "icon": "⚛️",
 "chapters": [
  {
   "title": "1: Electric Charges and Fields",
   "points": [
    [
     "Electric charge is a basic property of matter, and it comes in two kinds, positive and negative. Like charges repel each other and unlike charges attract. The total charge of an isolated system stays constant, so charge is conserved. Charge is quantised, meaning it comes in whole-number multiples of the elementary charge e, which is about 1.6 x 10^-19 coulomb.",
     "Like repel, unlike attract; charge conserved and quantised"
    ],
    [
     "Coulomb's law gives the force between two point charges. The force is proportional to the product of the charges and inversely proportional to the square of the distance between them, written F = k q1 q2 / r^2. Here k is about 9 x 10^9 in SI units. The force acts along the line joining the charges, attractive for opposite signs and repulsive for the same sign.",
     "Coulomb: F = k q1 q2 / r^2"
    ],
    [
     "An electric field is the region around a charge where another charge feels a force. Electric field strength E at a point is the force per unit positive test charge, E = F / q. Field lines start on positive charges and end on negative charges, and they never cross each other. Closely spaced field lines show a stronger field.",
     "E = F / q; field lines never cross"
    ],
    [
     "An electric dipole is a pair of equal and opposite charges separated by a small distance. Its dipole moment p equals charge times separation, and it points from the negative charge to the positive charge. In a uniform electric field a dipole feels a torque that tries to align it with the field. The net force on a dipole in a uniform field is zero.",
     "Dipole p = q x separation, minus to plus"
    ],
    [
     "Electric flux measures how much electric field passes through a surface. For a uniform field it depends on field strength, area, and the angle between the field and the normal to the surface. Flux is maximum when field lines pass straight through the surface. Flux is zero when the field slides along the surface.",
     "Flux: field through a surface"
    ],
    [
     "Gauss's law says the total electric flux through a closed surface equals the enclosed charge divided by epsilon-zero. It makes finding fields easy when charge is spread with high symmetry. Using it we get simple results, such as the field of a uniformly charged spherical shell acting outside like a point charge at its centre. Inside such a shell the electric field is zero.",
     "Gauss: flux = enclosed charge / epsilon-zero"
    ]
   ],
   "quiz": [
    [
     "What happens when two positive charges are brought near each other?",
     [
      "They attract",
      "They repel",
      "Nothing happens",
      "They become neutral"
     ],
     1,
     "Like charges repel each other. Trick: same sign pushes away, opposite sign pulls close."
    ],
    [
     "Inside a uniformly charged spherical shell, the electric field is:",
     [
      "Maximum at centre",
      "Same as outside",
      "Zero",
      "Infinite"
     ],
     2,
     "By Gauss's law no charge is enclosed inside, so the field inside the shell is zero. Trick: empty inside, zero field."
    ]
   ],
   "sections": [
    [
     "What is electric charge",
     "Rub a plastic scale on dry hair and it picks up small pieces of paper. Rubbing transfers electrons, so one body gains negative charge and the other is left positive. Charge is not created in this process, it is only transferred, which is conservation of charge. Every charge found in nature is a whole multiple of the elementary charge e, about 1.6 x 10^-19 coulomb."
    ],
    [
     "Coulomb's law",
     "Coulomb measured the force between two small charged spheres. Doubling one charge doubles the force, but doubling the distance reduces the force to one fourth. This inverse-square behaviour is written F = k q1 q2 / r^2, with k about 9 x 10^9 in SI units. The law works best for point charges at rest."
    ],
    [
     "Electric field and field lines",
     "Instead of thinking of action at a distance, we say a charge creates an electric field around itself. A second charge placed in that field feels a force E times its own charge. Field lines picture this field, leaving positive charges and entering negative ones. Where lines are crowded the field is strong, and lines never intersect because the field at a point has only one direction."
    ],
    [
     "The electric dipole",
     "Many molecules behave like tiny dipoles because their positive and negative charge centres are slightly separated. The dipole moment measures this separation effect. Placed in a uniform field, the two charges are pulled in opposite directions, producing a turning effect called torque. The dipole finally aligns with the field, which is how polar molecules respond to an electric field."
    ],
    [
     "Electric flux",
     "Imagine rain falling through a ring. The amount passing through depends on the ring area and its tilt. Electric flux is the same idea for electric field passing through a surface. It is largest when the surface faces the field directly and zero when the field is parallel to the surface."
    ],
    [
     "Gauss's law and its uses",
     "Gauss's law connects the flux leaving a closed surface to the charge hidden inside it. If no charge is inside, as much flux enters as leaves, so total flux is zero. For symmetric charge distributions this one law gives the field quickly, without adding contributions from every small part of the charge. It shows the field inside a charged shell is zero and outside it behaves like a point charge at the centre."
    ]
   ],
   "remember": "Charges attract or repel by Coulomb's law, create electric fields, and Gauss's law links flux through a closed surface to the charge enclosed.",
   "doubts": [
    [
     "Why do field lines never cross each other?",
     "At a crossing point the field would have two directions at once, which is impossible because field direction at a point is unique."
    ],
    [
     "Is charge created when we rub two objects?",
     "No. Electrons are transferred from one object to the other, so total charge remains conserved."
    ],
    [
     "Why is a test charge taken as very small?",
     "So that it does not disturb the field it is measuring."
    ],
    [
     "What is the direction of dipole moment?",
     "From the negative charge towards the positive charge."
    ],
    [
     "Does Gauss's law hold for any closed surface?",
     "Yes, total flux depends only on enclosed charge, whatever the shape or size of the closed surface."
    ]
   ],
   "mindmap": {
    "t": "Electric Charges and Fields",
    "k": [
     {
      "t": "Charge",
      "k": [
       {
        "t": "Two kinds"
       },
       {
        "t": "Conservation"
       },
       {
        "t": "Quantisation"
       }
      ]
     },
     {
      "t": "Coulomb's law",
      "k": [
       {
        "t": "F = k q1 q2 / r^2"
       },
       {
        "t": "Inverse square"
       },
       {
        "t": "Along joining line"
       }
      ]
     },
     {
      "t": "Electric field",
      "k": [
       {
        "t": "E = F / q"
       },
       {
        "t": "Field lines"
       },
       {
        "t": "Never cross"
       }
      ]
     },
     {
      "t": "Dipole",
      "k": [
       {
        "t": "p = q x separation"
       },
       {
        "t": "Torque in field"
       },
       {
        "t": "Aligns with field"
       }
      ]
     },
     {
      "t": "Gauss's law",
      "k": [
       {
        "t": "Flux"
       },
       {
        "t": "Enclosed charge"
       },
       {
        "t": "Symmetry makes it easy"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Electric field (Wikipedia)",
     "https://en.wikipedia.org/wiki/Electric_field"
    ]
   ]
  },
  {
   "title": "2: Electrostatic Potential and Capacitance",
   "points": [
    [
     "Electrostatic potential at a point is the work done per unit positive charge in bringing it from infinity to that point. Its SI unit is the volt, which is joule per coulomb. Potential is a scalar, so potentials from several charges simply add up. The potential due to a point charge falls off as 1/r, more slowly than the field which falls as 1/r^2.",
     "Potential V = work / charge; scalar, adds directly"
    ],
    [
     "Potential difference between two points is the work done per unit charge in moving between them. Points having the same potential form an equipotential surface. No work is done in moving a charge along an equipotential surface. Equipotential surfaces are always perpendicular to electric field lines.",
     "Equipotential: same V, no work along it"
    ],
    [
     "The electric field points in the direction in which potential decreases fastest. The relation is E = -dV/dr, where the negative sign shows this direction. For a uniform field, potential difference equals field strength times distance. This is why field lines go from higher potential to lower potential.",
     "E = -dV/dr; field goes high V to low V"
    ],
    [
     "A capacitor stores electric charge and energy. Its capacitance C is charge stored per unit potential difference, C = Q / V, measured in farad. A parallel plate capacitor has capacitance epsilon-zero times area divided by plate separation, in vacuum. Increasing plate area or decreasing separation increases capacitance.",
     "C = Q / V; parallel plate C = epsilon-zero A / d"
    ],
    [
     "Capacitors can be joined in series or in parallel. In parallel, capacitances simply add, giving a larger total. In series, the reciprocal of total capacitance is the sum of reciprocals, giving a smaller total. This is opposite to the rule for resistors.",
     "Parallel: C adds; series: reciprocals add"
    ],
    [
     "Filling a capacitor with a dielectric increases its capacitance. The dielectric becomes polarised and reduces the effective field between the plates. The energy stored in a charged capacitor is (1/2) C V^2. This stored energy can be released quickly when the capacitor discharges.",
     "Dielectric raises C; energy = (1/2) C V^2"
    ]
   ],
   "quiz": [
    [
     "The SI unit of capacitance is:",
     [
      "Volt",
      "Farad",
      "Coulomb",
      "Ohm"
     ],
     1,
     "Capacitance C = Q/V is measured in farad. Trick: farad for capacitance, volt for potential."
    ],
    [
     "Three capacitors in parallel give total capacitance that is:",
     [
      "Smaller than each",
      "Equal to sum of all",
      "Zero",
      "Equal to smallest"
     ],
     1,
     "In parallel capacitances add directly. Trick: parallel plates effectively make one bigger capacitor."
    ]
   ],
   "sections": [
    [
     "Potential: energy per charge",
     "Lifting a mass against gravity stores potential energy, and moving a charge against an electric field does the same. Dividing this work by the charge gives electrostatic potential, a property of the point itself. Because potential is a scalar, problems with many charges become simple addition. This makes potential easier to handle than the vector electric field."
    ],
    [
     "Equipotential surfaces",
     "Join all points at the same potential and you get an equipotential surface. Moving a charge on this surface needs no work, just as walking on level ground needs no climbing. Field lines always cut these surfaces at right angles. Closely spaced equipotential surfaces indicate a strong field."
    ],
    [
     "Field and potential relation",
     "Potential tells us the height of an electrical hill, and field tells us its slope. The steeper the fall of potential, the stronger the field, written E = -dV/dr. A positive charge naturally rolls down from high potential to low potential. In a uniform field this gives the simple relation potential difference equals E times distance."
    ],
    [
     "What a capacitor does",
     "A capacitor is two conductors separated by an insulator. Charging it moves electrons from one plate to the other, so one plate becomes positive and the other negative. Capacitance measures how much charge it holds for each volt applied. Camera flashes and many electronic circuits use capacitors to store and release energy quickly."
    ],
    [
     "Series and parallel combinations",
     "Joining capacitors in parallel is like making one capacitor with bigger plates, so capacitances add. In series the same charge appears on each capacitor and voltages divide among them. The total capacitance in series is smaller than the smallest individual one. Remembering that this is opposite to resistors prevents most mistakes."
    ],
    [
     "Dielectrics and stored energy",
     "Sliding an insulating slab between the plates polarises its molecules. Their small fields oppose the main field, so more charge can be stored at the same voltage and capacitance rises. The work done in charging is stored as electrical energy, (1/2) C V^2. A dielectric also lets the capacitor withstand higher voltage before breakdown."
    ]
   ],
   "remember": "Potential is work per unit charge, equipotential surfaces need no work to move along, and capacitors store charge and energy with C = Q/V.",
   "doubts": [
    [
     "Why is potential easier to use than field for many charges?",
     "Potential is a scalar, so values from different charges add directly without resolving directions."
    ],
    [
     "Why is no work done moving a charge on an equipotential surface?",
     "Work depends on potential difference, which is zero between points on the same equipotential surface."
    ],
    [
     "Does a capacitor store net charge?",
     "No, its plates carry equal and opposite charges, so net charge is zero; it stores separated charge and energy."
    ],
    [
     "Why does a dielectric increase capacitance?",
     "Polarisation of the dielectric reduces the field, so more charge is stored at the same voltage."
    ],
    [
     "What happens to capacitance if plate separation is doubled?",
     "For a parallel plate capacitor C is inversely proportional to separation, so capacitance becomes half."
    ]
   ],
   "mindmap": {
    "t": "Potential and Capacitance",
    "k": [
     {
      "t": "Potential",
      "k": [
       {
        "t": "Work per unit charge"
       },
       {
        "t": "Unit volt"
       },
       {
        "t": "Scalar"
       }
      ]
     },
     {
      "t": "Equipotential",
      "k": [
       {
        "t": "Same potential"
       },
       {
        "t": "No work along it"
       },
       {
        "t": "Perpendicular to field"
       }
      ]
     },
     {
      "t": "Field relation",
      "k": [
       {
        "t": "E = -dV/dr"
       },
       {
        "t": "High V to low V"
       },
       {
        "t": "Uniform field V = E d"
       }
      ]
     },
     {
      "t": "Capacitor",
      "k": [
       {
        "t": "C = Q / V"
       },
       {
        "t": "Parallel plate formula"
       },
       {
        "t": "Stores energy"
       }
      ]
     },
     {
      "t": "Combinations",
      "k": [
       {
        "t": "Parallel adds"
       },
       {
        "t": "Series reciprocals"
       },
       {
        "t": "Dielectric increases C"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Capacitance (Wikipedia)",
     "https://en.wikipedia.org/wiki/Capacitance"
    ]
   ]
  },
  {
   "title": "3: Current Electricity",
   "points": [
    [
     "Electric current is the rate of flow of electric charge, I = Q / t, measured in ampere. In metals the moving charges are electrons, but conventional current is taken opposite to electron flow. Drift velocity is the small average velocity with which electrons move through a conductor. Current is related to drift velocity, number density of electrons, charge and area of cross-section.",
     "I = Q / t; electrons drift slowly"
    ],
    [
     "Ohm's law says current through a conductor is proportional to potential difference across it, V = I R, at constant temperature. Resistance R depends on the material and dimensions, R = rho L / A, where rho is resistivity. Resistivity of metals increases with temperature. Materials that do not obey Ohm's law are called non-ohmic.",
     "V = I R; R = rho L / A"
    ],
    [
     "Resistors in series carry the same current and their resistances add. Resistors in parallel have the same voltage and reciprocals of resistance add. Cells also combine in series to add voltages and in parallel to supply larger current. Internal resistance of a cell causes terminal voltage to fall when current is drawn.",
     "Series R adds; parallel reciprocals add"
    ],
    [
     "Kirchhoff's rules solve complicated circuits. The junction rule says sum of currents entering a junction equals sum leaving it, expressing conservation of charge. The loop rule says algebraic sum of voltage changes around a closed loop is zero, expressing conservation of energy. Sign conventions must be followed carefully while applying them.",
     "Junction: charge conserved; loop: energy conserved"
    ],
    [
     "A Wheatstone bridge compares resistances accurately. It is balanced when the ratio of resistances in one pair of arms equals the ratio in the other pair, and then no current flows through the galvanometer. A metre bridge works on the same principle using a uniform wire. Balanced condition does not depend on the battery voltage.",
     "Wheatstone balanced: no galvanometer current"
    ],
    [
     "A potentiometer measures potential difference without drawing current from the source at balance. It compares an unknown emf with a known one using lengths of wire at balance points. Because no current is drawn at balance, it measures true emf, unlike a voltmeter. It can also compare emfs and find internal resistance of a cell.",
     "Potentiometer: measures emf drawing no current"
    ]
   ],
   "quiz": [
    [
     "If the length of a wire is doubled and area halved, its resistance becomes:",
     [
      "Same",
      "Double",
      "Four times",
      "Half"
     ],
     2,
     "R = rho L/A, so doubling L and halving A makes R four times. Trick: length up, area down, both raise R."
    ],
    [
     "At balance in a Wheatstone bridge, current through galvanometer is:",
     [
      "Maximum",
      "Zero",
      "Equal to battery current",
      "Infinite"
     ],
     1,
     "Balanced bridge means the galvanometer ends are at equal potential, so no current flows. Trick: balanced means silent galvanometer."
    ]
   ],
   "sections": [
    [
     "Current and drift velocity",
     "When a switch is closed, the electric field is set up through the wire almost instantly, so the bulb lights at once. Yet each electron drifts very slowly, colliding again and again with atoms. Current measures charge passing per second, not electron speed. More electrons per unit volume or a thicker wire allows more current for the same drift velocity."
    ],
    [
     "Ohm's law and resistance",
     "Ohm found that for many conductors voltage and current stay in fixed proportion. The constant ratio is resistance, which grows with length and shrinks with thickness. Resistivity is a property of the material itself, low for copper and high for nichrome. Heating a metal increases atomic vibrations, so its resistance rises."
    ],
    [
     "Series, parallel and cells",
     "In series the same current must pass through every resistor, so resistances simply add. In parallel current gets several paths, so total resistance falls below the smallest branch. A real cell has internal resistance, so its terminal voltage drops when it supplies current. Combining cells in series raises voltage, while parallel combination helps supply more current."
    ],
    [
     "Kirchhoff's rules",
     "Some circuits cannot be reduced by series-parallel steps alone. Kirchhoff's junction rule applies conservation of charge at every junction. His loop rule applies conservation of energy around any closed loop. Together they give enough equations to find every unknown current in the circuit."
    ],
    [
     "Wheatstone and metre bridges",
     "A bridge circuit turns a resistance measurement into a balance condition, which can be very accurate. When balanced, the galvanometer shows zero and resistance ratios are equal. The metre bridge uses a one-metre uniform wire so lengths replace two resistances. Unknown resistance is found from the balance length."
    ],
    [
     "Potentiometer",
     "A voltmeter draws some current and so reads slightly less than the true emf. A potentiometer at balance draws no current from the cell being measured. It compares potential drops along a uniform wire, so emf ratio equals balance length ratio. This makes it ideal for comparing emfs and finding internal resistance."
    ]
   ],
   "remember": "Current is charge flow per second, Ohm's law and Kirchhoff's rules analyse circuits, and bridges and potentiometers measure resistance and emf accurately.",
   "doubts": [
    [
     "Why does a bulb light instantly if electrons drift slowly?",
     "The electric field travels through the circuit almost at light speed, setting all electrons drifting together at once."
    ],
    [
     "Why does resistance of a metal increase with temperature?",
     "Atoms vibrate more and collide more often with drifting electrons."
    ],
    [
     "Why is total parallel resistance less than the smallest resistor?",
     "Extra parallel paths make it easier for current to flow overall."
    ],
    [
     "Why does terminal voltage fall when a cell supplies current?",
     "Some voltage is dropped across the cell's own internal resistance."
    ],
    [
     "Why is a potentiometer better than a voltmeter for emf?",
     "At balance it draws no current, so it measures the true emf without internal drop."
    ]
   ],
   "mindmap": {
    "t": "Current Electricity",
    "k": [
     {
      "t": "Current",
      "k": [
       {
        "t": "I = Q / t"
       },
       {
        "t": "Drift velocity"
       },
       {
        "t": "Conventional direction"
       }
      ]
     },
     {
      "t": "Ohm's law",
      "k": [
       {
        "t": "V = I R"
       },
       {
        "t": "R = rho L / A"
       },
       {
        "t": "Resistivity"
       }
      ]
     },
     {
      "t": "Combinations",
      "k": [
       {
        "t": "Series adds"
       },
       {
        "t": "Parallel reciprocals"
       },
       {
        "t": "Internal resistance"
       }
      ]
     },
     {
      "t": "Kirchhoff",
      "k": [
       {
        "t": "Junction rule"
       },
       {
        "t": "Loop rule"
       },
       {
        "t": "Conservation laws"
       }
      ]
     },
     {
      "t": "Measuring devices",
      "k": [
       {
        "t": "Wheatstone bridge"
       },
       {
        "t": "Metre bridge"
       },
       {
        "t": "Potentiometer"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Ohm's law (Wikipedia)",
     "https://en.wikipedia.org/wiki/Ohm%27s_law"
    ]
   ]
  },
  {
   "title": "4: Moving Charges and Magnetism",
   "points": [
    [
     "A moving charge in a magnetic field experiences a magnetic force. Its magnitude is q v B sin theta, where theta is the angle between velocity and field. The force is perpendicular to both velocity and field, so it changes direction of motion but not speed. A charge moving parallel to the field feels no magnetic force.",
     "Magnetic force q v B sin theta; speed unchanged"
    ],
    [
     "When a charge moves perpendicular to a uniform magnetic field, it travels in a circle. The magnetic force provides the centripetal force. Faster or heavier particles make larger circles, while stronger field makes smaller circles. This principle is used in the cyclotron to accelerate charged particles.",
     "Perpendicular entry: circular path"
    ],
    [
     "A current-carrying conductor in a magnetic field experiences a force, F = I L B sin theta. This is the working principle of the electric motor. Two parallel wires carrying current attract if currents are in the same direction and repel if opposite. This force between wires was used to define the ampere.",
     "Force on wire F = I L B sin theta; motor principle"
    ],
    [
     "The Biot-Savart law gives magnetic field due to a small current element. For a long straight wire, field circles the wire and decreases inversely with distance. At the centre of a circular loop, field is along the axis direction given by the right-hand rule. A solenoid produces a nearly uniform field inside, like a bar magnet.",
     "Biot-Savart: field from current elements"
    ],
    [
     "Ampere's circuital law relates magnetic field around a closed loop to the current passing through the loop. It is most useful for symmetric situations like a long straight wire, solenoid and toroid. Inside an ideal solenoid the field is uniform and depends on turns per unit length and current. Outside an ideal solenoid the field is nearly zero.",
     "Ampere's law: loop field linked to enclosed current"
    ],
    [
     "A current loop in a magnetic field experiences torque, which is used in a moving coil galvanometer. The galvanometer measures small currents by deflection of a coil against a spring. Adding a shunt resistance converts it into an ammeter, and adding high series resistance converts it into a voltmeter. Torque on a coil depends on number of turns, current, area and field.",
     "Galvanometer: shunt makes ammeter, series R makes voltmeter"
    ]
   ],
   "quiz": [
    [
     "A charge moving parallel to a magnetic field experiences force:",
     [
      "Maximum",
      "Zero",
      "Equal to qvB",
      "Infinite"
     ],
     1,
     "Force is q v B sin theta and theta is zero for parallel motion, so force is zero. Trick: sin zero kills the force."
    ],
    [
     "Two parallel wires carrying currents in the same direction:",
     [
      "Repel",
      "Attract",
      "Feel no force",
      "Rotate only"
     ],
     1,
     "Parallel currents in the same direction attract each other. Trick: same direction, wires come together."
    ]
   ],
   "sections": [
    [
     "Magnetic force on a charge",
     "A stationary charge feels no magnetic force, but a moving charge does. The force is always sideways to the motion, like a steering push that never speeds the particle up. Because it does no work, kinetic energy and speed stay constant. Direction is found by the right-hand rule, remembering sign for negative charges."
    ],
    [
     "Circular motion and cyclotron",
     "With velocity perpendicular to field, the sideways force keeps bending the path into a circle. Radius grows with momentum and shrinks with stronger field or larger charge. A cyclotron uses this circling with alternating voltage to give the particle many small pushes. It is used to produce high-energy particles for research and medicine."
    ],
    [
     "Force on a current-carrying wire",
     "Current is moving charge, so a wire in a magnetic field is pushed sideways. Reversing current or field reverses the push, which is how motors are controlled. Two nearby wires exert forces on each other through their magnetic fields. Same-direction currents attract and opposite currents repel."
    ],
    [
     "Biot-Savart law",
     "Every small piece of a current-carrying wire contributes to the magnetic field at a point. Biot-Savart law adds these contributions with correct directions. For a long straight wire the field forms circles around the wire, shown by iron filings. For a loop, field at the centre points along its axis."
    ],
    [
     "Ampere's circuital law",
     "Ampere's law is the magnetic partner of Gauss's law, useful when symmetry is high. It links field around a closed path to current threading that path. Applied to a solenoid it shows the inside field is uniform and proportional to turns per length and current. A toroid keeps its field confined inside the ring."
    ],
    [
     "Torque and galvanometer",
     "A rectangular coil in a magnetic field has opposite forces on its two sides, producing torque. In a galvanometer this torque twists a spring until balance, and deflection measures current. A low shunt in parallel lets most current bypass the coil, making an ammeter. A high resistance in series limits current, making a voltmeter."
    ]
   ],
   "remember": "Moving charges and currents create and feel magnetic forces, described by Biot-Savart and Ampere's laws, and torque on coils powers motors and galvanometers.",
   "doubts": [
    [
     "Why does magnetic force not change speed of a charge?",
     "It acts perpendicular to velocity, so it does no work and kinetic energy stays constant."
    ],
    [
     "Why does a cyclotron not work well for electrons?",
     "Electrons quickly become relativistic, their mass effectively increases and they fall out of step with the alternating voltage."
    ],
    [
     "How is direction of field around a straight wire found?",
     "By right-hand thumb rule: thumb along current, curled fingers show field direction."
    ],
    [
     "Why is solenoid field uniform inside?",
     "Contributions from all turns add along the axis, while outside they nearly cancel."
    ],
    [
     "Why must an ammeter have very low resistance?",
     "It is connected in series and should not reduce the current it is measuring."
    ]
   ],
   "mindmap": {
    "t": "Moving Charges and Magnetism",
    "k": [
     {
      "t": "Force on charge",
      "k": [
       {
        "t": "q v B sin theta"
       },
       {
        "t": "Perpendicular to motion"
       },
       {
        "t": "No work done"
       }
      ]
     },
     {
      "t": "Circular path",
      "k": [
       {
        "t": "Radius grows with momentum"
       },
       {
        "t": "Cyclotron"
       },
       {
        "t": "Helical if angled"
       }
      ]
     },
     {
      "t": "Force on wire",
      "k": [
       {
        "t": "I L B sin theta"
       },
       {
        "t": "Motor principle"
       },
       {
        "t": "Parallel wires attract/repel"
       }
      ]
     },
     {
      "t": "Field laws",
      "k": [
       {
        "t": "Biot-Savart"
       },
       {
        "t": "Ampere's law"
       },
       {
        "t": "Right-hand rule"
       }
      ]
     },
     {
      "t": "Torque devices",
      "k": [
       {
        "t": "Coil torque"
       },
       {
        "t": "Galvanometer"
       },
       {
        "t": "Ammeter and voltmeter"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Lorentz force (Wikipedia)",
     "https://en.wikipedia.org/wiki/Lorentz_force"
    ]
   ]
  },
  {
   "title": "5: Magnetism and Matter",
   "points": [
    [
     "A bar magnet behaves like a magnetic dipole with north and south poles. Like poles repel and unlike poles attract. Magnetic field lines outside a magnet go from north to south and form closed loops. Cutting a magnet gives two smaller magnets, never an isolated pole.",
     "Magnet = dipole; no isolated pole"
    ],
    [
     "Earth itself acts like a huge magnet. Magnetic declination is the angle between geographic north and magnetic north at a place. Magnetic inclination or dip is the angle the field makes with the horizontal. Near magnetic poles the field is nearly vertical, while at the magnetic equator it is nearly horizontal.",
     "Declination: compass offset; inclination: dip angle"
    ],
    [
     "Magnetisation describes how strongly a material becomes magnetised in an external field. Magnetic intensity H is related to the magnetising field produced by currents. Susceptibility tells how easily a material magnetises, and permeability tells how well it supports magnetic field. Relative permeability greater than one means field is strengthened inside the material.",
     "Susceptibility: ease of magnetising"
    ],
    [
     "Diamagnetic substances are weakly repelled by a magnet and have small negative susceptibility. Paramagnetic substances are weakly attracted and have small positive susceptibility. Ferromagnetic substances like iron are strongly attracted and can retain magnetism. Diamagnetism is present in all materials but is often masked by stronger effects.",
     "Dia weak repel, para weak attract, ferro strong"
    ],
    [
     "Ferromagnetism comes from domains, tiny regions where atomic magnetic moments are aligned. An external field grows favourably oriented domains, magnetising the material. When the field is removed, some magnetisation may remain, called retentivity. The reverse field needed to remove it is called coercivity.",
     "Domains explain ferromagnetism; retentivity and coercivity"
    ],
    [
     "The hysteresis loop shows magnetisation lagging behind the applied field. Hard magnetic materials have wide loops, high retentivity and high coercivity, suitable for permanent magnets. Soft magnetic materials have narrow loops and are used in transformer cores. Heating a ferromagnet above its Curie temperature destroys its ferromagnetism.",
     "Hard magnet: wide loop; soft iron: narrow loop"
    ]
   ],
   "quiz": [
    [
     "Which material is strongly attracted by a magnet and can become a permanent magnet?",
     [
      "Diamagnetic",
      "Paramagnetic",
      "Ferromagnetic",
      "Non-magnetic"
     ],
     2,
     "Ferromagnetic materials like iron magnetise strongly and retain magnetism. Trick: ferro means iron-like strong magnetism."
    ],
    [
     "Magnetic declination at a place is angle between:",
     [
      "Field and vertical",
      "Geographic north and magnetic north",
      "Two bar magnets",
      "Equator and pole"
     ],
     1,
     "Declination is the compass correction between true north and magnetic north. Trick: declination is direction difference."
    ]
   ],
   "sections": [
    [
     "Bar magnet as dipole",
     "A bar magnet has two poles that always appear together. Its field pattern resembles that of an electric dipole, except field lines are closed loops. Magnetic moment measures strength and direction of the dipole, pointing from south to north inside the magnet. Torque in an external field tends to align the magnet with the field, as in a compass needle."
    ],
    [
     "Earth's magnetism",
     "A freely suspended compass needle points roughly north because Earth has its own magnetic field. The small angle between true north and compass north is declination, important for navigation. Dip angle tells how steeply field lines enter Earth at a place. These elements vary from place to place and slowly with time."
    ],
    [
     "Magnetisation and susceptibility",
     "When a material is placed in a magnetising field, its atomic moments respond. Magnetisation is magnetic moment per unit volume. Susceptibility compares magnetisation produced with the applied intensity. Its sign and size classify materials into diamagnetic, paramagnetic and ferromagnetic."
    ],
    [
     "Three kinds of magnetic materials",
     "Diamagnetic materials like bismuth and water are feebly repelled. Paramagnetic materials like aluminium are feebly attracted, and their effect weakens with heating. Ferromagnetic materials like iron, cobalt and nickel are pulled strongly. Their behaviour is explained by domains and strong interaction between neighbouring atomic moments."
    ],
    [
     "Domains, retentivity, coercivity",
     "Inside an unmagnetised iron piece, domains point in random directions and cancel out. An external field aligns domains, producing strong magnetisation. After removing the field, leftover magnetisation is retentivity. Coercivity is the reverse field needed to wipe that leftover magnetisation away."
    ],
    [
     "Hysteresis and uses",
     "Plotting magnetisation against applied field gives a loop, not a single line, because the material remembers its past. Wide loops mean more energy loss per cycle but make good permanent magnets. Narrow loops lose little energy, ideal for transformer and electromagnet cores. Above Curie temperature thermal disorder destroys domain alignment."
    ]
   ],
   "remember": "Magnets are dipoles, Earth has declination and dip, and materials are diamagnetic, paramagnetic or ferromagnetic according to susceptibility and domains.",
   "doubts": [
    [
     "Why can we not get a single magnetic pole by cutting a magnet?",
     "Each piece still has aligned domains with both north and south poles; magnetic monopoles are not observed."
    ],
    [
     "Why does a compass not point exactly to geographic north?",
     "Because of magnetic declination, the angle between magnetic and geographic north."
    ],
    [
     "Why are soft iron cores used in transformers?",
     "Narrow hysteresis loop means small energy loss and easy magnetisation and demagnetisation."
    ],
    [
     "What happens above Curie temperature?",
     "Ferromagnetic material becomes paramagnetic as thermal motion destroys domain alignment."
    ],
    [
     "Is diamagnetism temperature dependent?",
     "Almost independent of temperature, unlike paramagnetism which weakens on heating."
    ]
   ],
   "mindmap": {
    "t": "Magnetism and Matter",
    "k": [
     {
      "t": "Bar magnet",
      "k": [
       {
        "t": "Dipole"
       },
       {
        "t": "Closed field lines"
       },
       {
        "t": "No monopole"
       }
      ]
     },
     {
      "t": "Earth's field",
      "k": [
       {
        "t": "Declination"
       },
       {
        "t": "Inclination or dip"
       },
       {
        "t": "Compass"
       }
      ]
     },
     {
      "t": "Key quantities",
      "k": [
       {
        "t": "Magnetisation"
       },
       {
        "t": "Susceptibility"
       },
       {
        "t": "Permeability"
       }
      ]
     },
     {
      "t": "Materials",
      "k": [
       {
        "t": "Diamagnetic"
       },
       {
        "t": "Paramagnetic"
       },
       {
        "t": "Ferromagnetic"
       }
      ]
     },
     {
      "t": "Hysteresis",
      "k": [
       {
        "t": "Domains"
       },
       {
        "t": "Retentivity, coercivity"
       },
       {
        "t": "Hard and soft magnets"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Magnetism (Wikipedia)",
     "https://en.wikipedia.org/wiki/Magnetism"
    ]
   ]
  },
  {
   "title": "6: Electromagnetic Induction",
   "points": [
    [
     "Magnetic flux is magnetic field passing through a surface, depending on field, area and angle. Electromagnetic induction is production of emf when magnetic flux through a circuit changes. Flux can change by changing field, area, or orientation of the coil. A steady flux, however large, induces no emf.",
     "Changing flux induces emf"
    ],
    [
     "Faraday's law says induced emf magnitude equals rate of change of magnetic flux. With N turns, emf is N times the rate of change of flux through one turn. Faster change gives larger emf. This is the principle behind electric generators.",
     "Faraday: emf = rate of change of flux"
    ],
    [
     "Lenz's law gives direction of induced current. The induced current opposes the change in flux that produces it. This opposition follows from conservation of energy. Pushing a magnet into a coil induces current whose field pushes back against the magnet.",
     "Lenz: induced effect opposes the change"
    ],
    [
     "Motional emf arises when a conductor moves through a magnetic field. Charges in the moving rod experience magnetic force and separate to its ends. For a rod of length L moving with speed v perpendicular to field B, emf is B L v. This also follows from Faraday's law as area swept changes flux.",
     "Motional emf = B L v"
    ],
    [
     "Self-induction is induction in a coil due to change in its own current. Inductance L measures flux linkage per unit current, in henry. Induced emf opposes change in current, so inductance resists sudden current changes. Energy stored in an inductor is (1/2) L I^2.",
     "Inductor opposes current change; energy (1/2) L I^2"
    ],
    [
     "Mutual induction is induction in one coil due to changing current in a nearby coil. It is the working principle of the transformer. AC generators convert mechanical energy into electrical energy by rotating a coil in a magnetic field. Output emf varies sinusoidally with time.",
     "Mutual induction: transformer principle"
    ]
   ],
   "quiz": [
    [
     "Induced emf in a coil is largest when magnetic flux:",
     [
      "Is maximum and steady",
      "Changes fastest",
      "Is zero and steady",
      "Is constant"
     ],
     1,
     "Faraday's law depends on rate of change of flux, not flux value. Trick: change, not amount, makes emf."
    ],
    [
     "Direction of induced current is given by:",
     [
      "Ohm's law",
      "Lenz's law",
      "Ampere's law",
      "Gauss's law"
     ],
     1,
     "Lenz's law says induced current opposes the flux change causing it. Trick: Lenz resists change."
    ]
   ],
   "sections": [
    [
     "Magnetic flux and induction",
     "Faraday found that a magnet moving near a coil produced current, but a stationary magnet did not. The common factor was changing magnetic flux through the coil. Flux depends on field strength, coil area and tilt. Induction happens whenever any of these changes with time."
    ],
    [
     "Faraday's law",
     "The faster flux changes, the larger the induced emf. More turns in the coil multiply the effect because each turn contributes. This law quantifies induction exactly. Generators exploit it by rotating coils quickly in strong fields."
    ],
    [
     "Lenz's law and energy",
     "Induced current always fights the change producing it. If it helped instead, energy would be created from nothing. Extra mechanical work done pushing a magnet against this opposition becomes electrical energy. Lenz's law is thus conservation of energy in disguise."
    ],
    [
     "Motional emf",
     "A metal rod moving across field lines has its free electrons pushed to one end. Charge separation builds an emf between the ends, B L v for perpendicular motion. If the rod is part of a circuit, current flows. The same result comes from counting flux change due to swept area."
    ],
    [
     "Self-induction",
     "When current in a coil changes, its own magnetic flux changes and induces a back emf. Inductance measures how strongly the coil resists current change. This is why current in an inductive circuit grows and decays gradually. Energy is stored in the magnetic field of the inductor."
    ],
    [
     "Mutual induction and generator",
     "Changing current in one coil induces emf in a neighbouring coil, called mutual induction. Transformers use this to step AC voltage up or down. In an AC generator, mechanical rotation continuously changes flux through a coil. The resulting emf alternates sinusoidally, giving alternating current."
    ]
   ],
   "remember": "Changing magnetic flux induces emf by Faraday's law, direction follows Lenz's law, and self and mutual induction underlie inductors, transformers and generators.",
   "doubts": [
    [
     "Why does a stationary magnet near a coil induce no current?",
     "Flux through the coil is constant, so rate of change of flux is zero."
    ],
    [
     "Why is extra work needed to push a magnet into a coil?",
     "Induced current creates a field opposing the motion, and work done against it becomes electrical energy."
    ],
    [
     "Does inductance oppose current or change of current?",
     "It opposes change of current, not steady current itself."
    ],
    [
     "Why do generators produce alternating emf?",
     "Rotating coil makes flux vary sinusoidally, so induced emf reverses direction periodically."
    ],
    [
     "What is the unit of inductance?",
     "Henry."
    ]
   ],
   "mindmap": {
    "t": "Electromagnetic Induction",
    "k": [
     {
      "t": "Flux",
      "k": [
       {
        "t": "Field through surface"
       },
       {
        "t": "Change matters"
       },
       {
        "t": "Area and angle"
       }
      ]
     },
     {
      "t": "Faraday's law",
      "k": [
       {
        "t": "Emf = flux change rate"
       },
       {
        "t": "More turns, more emf"
       },
       {
        "t": "Generator"
       }
      ]
     },
     {
      "t": "Lenz's law",
      "k": [
       {
        "t": "Opposes change"
       },
       {
        "t": "Energy conservation"
       },
       {
        "t": "Direction of current"
       }
      ]
     },
     {
      "t": "Motional emf",
      "k": [
       {
        "t": "Moving rod"
       },
       {
        "t": "Emf = B L v"
       },
       {
        "t": "Charge separation"
       }
      ]
     },
     {
      "t": "Inductance",
      "k": [
       {
        "t": "Self-induction"
       },
       {
        "t": "Mutual induction"
       },
       {
        "t": "Energy (1/2) L I^2"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Electromagnetic induction (Wikipedia)",
     "https://en.wikipedia.org/wiki/Electromagnetic_induction"
    ]
   ]
  },
  {
   "title": "7: Alternating Current",
   "points": [
    [
     "Alternating current reverses direction periodically, unlike direct current which flows one way. AC voltage and current vary sinusoidally with time. Root mean square value is the effective value that produces same heating as DC. For a sine wave, rms value is peak value divided by square root of two.",
     "RMS = peak / root 2; effective heating value"
    ],
    [
     "In a pure resistor, voltage and current are in phase. In a pure inductor, current lags voltage by a quarter cycle because inductance opposes change. In a pure capacitor, current leads voltage by a quarter cycle. Inductive reactance increases with frequency, while capacitive reactance decreases with frequency.",
     "R in phase, L lags, C leads"
    ],
    [
     "In a series LCR circuit, impedance combines resistance and net reactance. Impedance is square root of R^2 plus (X_L - X_C)^2. Phase angle depends on which reactance is larger. Current is maximum when impedance is minimum.",
     "Impedance Z combines R and reactance"
    ],
    [
     "Resonance occurs when inductive and capacitive reactances are equal. At resonance impedance equals resistance only and current is maximum. Resonant frequency depends on L and C. Sharpness of resonance is measured by quality factor Q, important in radio tuning.",
     "Resonance: X_L = X_C, current maximum"
    ],
    [
     "Average power in AC circuit depends on rms voltage, rms current and power factor cos phi. Pure inductor or capacitor consumes zero average power over a cycle. Power factor is improved in industries to reduce losses. Wattless current flows without consuming power when phase difference is a quarter cycle.",
     "Power = V_rms I_rms cos phi"
    ],
    [
     "A transformer works on mutual induction and works only with AC. It steps voltage up or down according to turns ratio of secondary to primary. Ideal transformer conserves power, so stepping voltage up steps current down. Real transformers lose some energy as heat, eddy currents and flux leakage.",
     "Transformer: turns ratio sets voltage ratio; AC only"
    ]
   ],
   "quiz": [
    [
     "RMS value of AC is defined by:",
     [
      "Peak value",
      "Heating effect equal to DC",
      "Average over full cycle",
      "Maximum current"
     ],
     1,
     "RMS is the DC value giving same heating. Trick: rms means effective for heating."
    ],
    [
     "At resonance in series LCR circuit, impedance is:",
     [
      "Maximum",
      "Equal to resistance only",
      "Zero",
      "Infinite"
     ],
     1,
     "Reactances cancel at resonance leaving only resistance, so current is maximum. Trick: resonance cancels reactance."
    ]
   ],
   "sections": [
    [
     "AC and rms values",
     "Mains supply alternates direction many times each second. Simple average over a full cycle is zero, so it cannot describe heating effect. RMS value solves this by squaring, averaging and taking square root. A 230 volt AC supply means 230 volt rms, not peak."
    ],
    [
     "R, L and C behaviour",
     "Resistor voltage and current rise and fall together. Inductor resists current change, so current lags behind voltage. Capacitor charges first, so current leads voltage. Reactances show how opposition of L and C depends on frequency in opposite ways."
    ],
    [
     "Series LCR and impedance",
     "When R, L and C are in series, same current flows through all. Voltages across L and C are opposite in phase and partly cancel. Impedance is the total opposition combining resistance and net reactance. Phasor diagrams make these phase relations easy to see."
    ],
    [
     "Resonance",
     "At one special frequency the two reactances become equal and cancel. Current then reaches maximum, limited only by resistance. Radios tune to a station by adjusting capacitance to resonate at its frequency. High Q means sharper, more selective resonance."
    ],
    [
     "Power and power factor",
     "Only the component of current in phase with voltage delivers average power. Power factor cos phi tells what fraction is useful. Low power factor means larger currents and more heating loss in supply lines. Capacitors are added in factories to improve power factor."
    ],
    [
     "Transformer",
     "Changing AC in primary coil creates changing flux in iron core. This induces emf in secondary coil proportional to its turns. More secondary turns give higher voltage, fewer give lower voltage. Laminated core reduces eddy current losses, and transformers make long-distance power transmission efficient."
    ]
   ],
   "remember": "AC is described by rms values, LCR circuits show phase and resonance, power depends on power factor, and transformers change AC voltage by turns ratio.",
   "doubts": [
    [
     "Why is average AC over a full cycle not useful?",
     "Positive and negative halves cancel to zero, though heating effect is real, so rms value is used."
    ],
    [
     "Why does current lag in an inductor?",
     "Inductance opposes change in current, delaying its rise and fall."
    ],
    [
     "Why does a transformer not work on steady DC?",
     "Steady DC gives constant flux, so no emf is induced in secondary."
    ],
    [
     "What is wattless current?",
     "Current a quarter cycle out of phase with voltage, consuming zero average power."
    ],
    [
     "Why is power transmitted at high voltage?",
     "Higher voltage means lower current for same power, reducing heating losses in lines."
    ]
   ],
   "mindmap": {
    "t": "Alternating Current",
    "k": [
     {
      "t": "Basics",
      "k": [
       {
        "t": "Sinusoidal"
       },
       {
        "t": "RMS value"
       },
       {
        "t": "Peak value"
       }
      ]
     },
     {
      "t": "Elements",
      "k": [
       {
        "t": "Resistor in phase"
       },
       {
        "t": "Inductor lags"
       },
       {
        "t": "Capacitor leads"
       }
      ]
     },
     {
      "t": "LCR circuit",
      "k": [
       {
        "t": "Impedance"
       },
       {
        "t": "Phase angle"
       },
       {
        "t": "Phasors"
       }
      ]
     },
     {
      "t": "Resonance",
      "k": [
       {
        "t": "X_L = X_C"
       },
       {
        "t": "Maximum current"
       },
       {
        "t": "Quality factor"
       }
      ]
     },
     {
      "t": "Power and transformer",
      "k": [
       {
        "t": "Power factor"
       },
       {
        "t": "Wattless current"
       },
       {
        "t": "Turns ratio"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Alternating current (Wikipedia)",
     "https://en.wikipedia.org/wiki/Alternating_current"
    ]
   ]
  },
  {
   "title": "8: Electromagnetic Waves",
   "points": [
    [
     "A changing electric field produces a magnetic field, just as changing magnetic field produces electric field. Maxwell added displacement current to Ampere's law to include this effect. Displacement current exists where electric field changes, such as between capacitor plates. This completed the symmetry of electromagnetism.",
     "Displacement current: changing E acts like current"
    ],
    [
     "Maxwell's equations predict electromagnetic waves travelling at speed of light. In vacuum this speed c is about 3 x 10^8 metre per second. Electric and magnetic fields in the wave are perpendicular to each other and to direction of travel. So electromagnetic waves are transverse waves.",
     "EM wave: E and B perpendicular, speed c"
    ],
    [
     "Electromagnetic waves carry energy and momentum. They need no material medium and can travel through vacuum. Their speed in vacuum is same for all frequencies. Intensity depends on amplitude of fields.",
     "EM waves need no medium, carry energy"
    ],
    [
     "The electromagnetic spectrum arranges waves by frequency or wavelength. Order of increasing frequency is radio, microwave, infrared, visible, ultraviolet, X-rays and gamma rays. All travel at same speed in vacuum but differ in energy and interaction with matter. Visible light is only a tiny part of the spectrum.",
     "Spectrum: radio to gamma, visible is tiny part"
    ],
    [
     "Radio waves are used in communication and broadcasting. Microwaves are used in radar and microwave ovens. Infrared is heat radiation used in remote controls and thermal imaging. Ultraviolet causes sunburn and is used for sterilisation, while X-rays image bones and gamma rays come from nuclear processes.",
     "Each band has special uses"
    ],
    [
     "Production methods differ across the spectrum. Accelerating charges produce electromagnetic waves. Radio waves come from oscillating circuits, infrared from hot bodies, X-rays from fast electrons hitting metal targets, and gamma rays from nuclei. Higher frequency means higher photon energy.",
     "Accelerating charge produces EM waves"
    ]
   ],
   "quiz": [
    [
     "Speed of electromagnetic waves in vacuum is about:",
     [
      "3 x 10^6 m/s",
      "3 x 10^8 m/s",
      "3 x 10^10 m/s",
      "Depends on frequency"
     ],
     1,
     "All EM waves travel at c, about 3 x 10^8 m/s in vacuum. Trick: same c for radio to gamma."
    ],
    [
     "Which has highest frequency in EM spectrum?",
     [
      "Radio waves",
      "Visible light",
      "X-rays",
      "Gamma rays"
     ],
     3,
     "Gamma rays have highest frequency and energy. Trick: spectrum ends with gamma at top."
    ]
   ],
   "sections": [
    [
     "Displacement current",
     "While a capacitor charges, no charge crosses the gap between plates, yet magnetic field exists there. Maxwell realised changing electric field in the gap acts like a current. He called it displacement current. Adding it made Ampere's law consistent everywhere."
    ],
    [
     "Maxwell and waves",
     "Maxwell's equations showed changing electric and magnetic fields can sustain each other. A disturbance can travel as a wave even through empty space. Calculated speed matched speed of light, revealing light is an electromagnetic wave. This unified electricity, magnetism and optics."
    ],
    [
     "Nature of EM waves",
     "In an EM wave, electric and magnetic fields oscillate at right angles to each other. Both are perpendicular to direction of propagation, so wave is transverse. Energy flows in direction of travel. Waves carry momentum, giving radiation pressure, though very small."
    ],
    [
     "The spectrum",
     "Sorting EM waves by wavelength gives the electromagnetic spectrum. Radio waves have longest wavelength and gamma rays shortest. Frequency increases opposite way, and photon energy increases with frequency. Our eyes detect only narrow visible band between infrared and ultraviolet."
    ],
    [
     "Uses of different bands",
     "Each band interacts with matter differently, giving special applications. Microwaves heat water in food, infrared senses heat, ultraviolet kills germs but harms skin. X-rays pass through flesh but are stopped more by bone, making medical images. Gamma rays are used in cancer treatment with great care."
    ],
    [
     "How waves are produced",
     "Whenever charge accelerates, it radiates electromagnetic waves. Oscillating charges in antennas produce radio waves. Hot objects emit infrared and visible light. Sudden stopping of fast electrons produces X-rays, and nuclear changes emit gamma rays."
    ]
   ],
   "remember": "Maxwell's displacement current leads to transverse electromagnetic waves travelling at c, forming a spectrum from radio waves to gamma rays.",
   "doubts": [
    [
     "Why was displacement current needed?",
     "To explain magnetic field between capacitor plates where no conduction current flows but electric field changes."
    ],
    [
     "Do EM waves need a medium?",
     "No, they travel through vacuum at speed c."
    ],
    [
     "Why is visible light only small part of spectrum?",
     "Spectrum spans huge frequency range and eyes evolved to detect only narrow band."
    ],
    [
     "Which is more energetic, X-ray or radio photon?",
     "X-ray photon, because energy increases with frequency."
    ],
    [
     "Are EM waves transverse or longitudinal?",
     "Transverse, fields are perpendicular to direction of travel."
    ]
   ],
   "mindmap": {
    "t": "Electromagnetic Waves",
    "k": [
     {
      "t": "Maxwell",
      "k": [
       {
        "t": "Displacement current"
       },
       {
        "t": "Changing fields"
       },
       {
        "t": "Unified theory"
       }
      ]
     },
     {
      "t": "Wave nature",
      "k": [
       {
        "t": "Transverse"
       },
       {
        "t": "E perpendicular B"
       },
       {
        "t": "Speed c"
       }
      ]
     },
     {
      "t": "Properties",
      "k": [
       {
        "t": "No medium needed"
       },
       {
        "t": "Carry energy"
       },
       {
        "t": "Carry momentum"
       }
      ]
     },
     {
      "t": "Spectrum",
      "k": [
       {
        "t": "Radio to gamma"
       },
       {
        "t": "Visible tiny part"
       },
       {
        "t": "Frequency order"
       }
      ]
     },
     {
      "t": "Uses",
      "k": [
       {
        "t": "Communication"
       },
       {
        "t": "Medical imaging"
       },
       {
        "t": "Heating and sterilising"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Electromagnetic radiation (Wikipedia)",
     "https://en.wikipedia.org/wiki/Electromagnetic_radiation"
    ]
   ]
  },
  {
   "title": "9: Ray Optics and Optical Instruments",
   "points": [
    [
     "Reflection follows simple laws: angle of incidence equals angle of reflection, and incident ray, reflected ray and normal lie in one plane. Spherical mirrors form images described by mirror formula 1/f = 1/v + 1/u. Focal length is half radius of curvature. Sign convention must be applied consistently for distances.",
     "Mirror: 1/f = 1/v + 1/u; f = R/2"
    ],
    [
     "Refraction is bending of light when it passes between media of different optical density. Snell's law relates sines of angles to refractive indices of the two media. Refractive index measures how much light slows in a medium compared to vacuum. Apparent depth of an object in water is less than real depth due to refraction.",
     "Snell law; apparent depth less than real"
    ],
    [
     "Total internal reflection occurs when light in denser medium hits boundary beyond critical angle. Then no refraction occurs and light reflects fully inside. Optical fibres use total internal reflection to carry light signals over long distances. Diamond sparkles partly due to total internal reflection.",
     "Beyond critical angle: total internal reflection; fibres"
    ],
    [
     "A lens refracts light to converge or diverge it. Lens formula is 1/f = 1/v - 1/u with sign convention, and power of lens is reciprocal of focal length in metres, in dioptre. Convex lens is converging and concave lens is diverging. Magnification is ratio of image height to object height.",
     "Lens power in dioptre = 1/f in metres"
    ],
    [
     "Refraction through a prism deviates light towards its base. Deviation depends on prism angle, refractive index and angle of incidence, with a minimum deviation position. A prism splits white light into colours because refractive index depends on wavelength. This splitting is called dispersion.",
     "Prism: deviation and dispersion"
    ],
    [
     "Optical instruments magnify images for eye. Simple microscope uses one convex lens as magnifier. Compound microscope uses objective and eyepiece for high magnification of tiny objects. Astronomical telescope uses objective and eyepiece to view distant objects, with magnifying power depending on focal lengths.",
     "Microscope for tiny, telescope for distant"
    ]
   ],
   "quiz": [
    [
     "Power of a lens of focal length 50 cm is:",
     [
      "0.5 dioptre",
      "2 dioptre",
      "5 dioptre",
      "50 dioptre"
     ],
     1,
     "Power = 1/f in metres = 1/0.5 = 2 dioptre. Trick: convert cm to metre first."
    ],
    [
     "Total internal reflection can occur only when light goes from:",
     [
      "Rarer to denser",
      "Denser to rarer beyond critical angle",
      "Vacuum to glass",
      "Any medium at any angle"
     ],
     1,
     "It needs denser to rarer passage and angle beyond critical. Trick: dense to rare, beyond critical."
    ]
   ],
   "sections": [
    [
     "Reflection and mirrors",
     "Polished surfaces reflect light regularly, forming images. Concave mirrors converge parallel rays to focus and are used in torches and shaving mirrors. Convex mirrors diverge rays and give wide field of view in vehicle mirrors. Mirror formula with sign convention predicts image position and magnification."
    ],
    [
     "Refraction and Snell's law",
     "Light changes speed entering a new medium, so its direction bends unless it enters normally. Snell's law quantifies bending using refractive indices. A coin in water appears raised because rays bend away from normal leaving water. Refractive index also explains why a stick looks bent in water."
    ],
    [
     "Total internal reflection",
     "Increasing incidence angle in denser medium increases refraction angle in rarer medium. At critical angle refracted ray grazes surface, and beyond it light reflects completely inside. Optical fibres guide light by repeated total internal reflection with little loss. Prisms in binoculars also use this effect."
    ],
    [
     "Lenses and power",
     "Convex lens brings parallel rays to focus, concave lens spreads them. Lens formula and ray diagrams locate images for different object positions. Power in dioptre adds when thin lenses are in contact. Spectacle lenses correct eye defects using suitable power."
    ],
    [
     "Prism and dispersion",
     "A prism bends light twice, deviating it towards base. Different colours bend by different amounts because refractive index varies with wavelength. Violet deviates most and red least, forming spectrum. Rainbow formation involves refraction, dispersion and internal reflection in water drops."
    ],
    [
     "Microscope and telescope",
     "Simple microscope magnifies by allowing object closer than near point. Compound microscope objective forms enlarged real image which eyepiece magnifies further. Telescope objective collects light from distant object and eyepiece magnifies its image. Larger objective aperture improves brightness and resolving power."
    ]
   ],
   "remember": "Reflection, refraction, total internal reflection, lenses and prisms form images, and microscopes and telescopes magnify near and distant objects.",
   "doubts": [
    [
     "Why does a pool look shallower than it is?",
     "Refraction at water surface makes apparent depth less than real depth."
    ],
    [
     "Why are convex mirrors used as rear-view mirrors?",
     "They give erect, diminished image with wider field of view."
    ],
    [
     "Why does prism split white light?",
     "Refractive index depends on wavelength, so colours deviate by different amounts."
    ],
    [
     "What is one dioptre?",
     "Power of lens of focal length one metre."
    ],
    [
     "Why do optical fibres lose little light?",
     "Light undergoes total internal reflection repeatedly inside fibre."
    ]
   ],
   "mindmap": {
    "t": "Ray Optics",
    "k": [
     {
      "t": "Reflection",
      "k": [
       {
        "t": "Laws of reflection"
       },
       {
        "t": "Spherical mirrors"
       },
       {
        "t": "Mirror formula"
       }
      ]
     },
     {
      "t": "Refraction",
      "k": [
       {
        "t": "Snell's law"
       },
       {
        "t": "Refractive index"
       },
       {
        "t": "Apparent depth"
       }
      ]
     },
     {
      "t": "Total internal reflection",
      "k": [
       {
        "t": "Critical angle"
       },
       {
        "t": "Optical fibre"
       },
       {
        "t": "Diamond sparkle"
       }
      ]
     },
     {
      "t": "Lenses",
      "k": [
       {
        "t": "Lens formula"
       },
       {
        "t": "Power dioptre"
       },
       {
        "t": "Magnification"
       }
      ]
     },
     {
      "t": "Instruments",
      "k": [
       {
        "t": "Prism dispersion"
       },
       {
        "t": "Microscope"
       },
       {
        "t": "Telescope"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Lens (optics) (Wikipedia)",
     "https://en.wikipedia.org/wiki/Lens_(optics)"
    ]
   ]
  },
  {
   "title": "10: Wave Optics",
   "points": [
    [
     "Huygens principle says every point on a wavefront acts as source of secondary wavelets. New wavefront is envelope of these wavelets. It explains reflection and refraction of light as wave phenomena. Wavefront is surface of constant phase.",
     "Huygens: wavelets build new wavefront"
    ],
    [
     "Coherent sources emit waves of same frequency with constant phase difference. Interference is superposition of waves from coherent sources giving bright and dark fringes. Constructive interference occurs when path difference is whole number of wavelengths. Destructive interference occurs at half-integer wavelengths.",
     "Interference needs coherent sources"
    ],
    [
     "Young's double slit experiment proved wave nature of light. Fringe width beta equals lambda D / d, where D is screen distance and d is slit separation. Fringes are equally spaced bright and dark bands. Using white light gives coloured fringes with white central fringe.",
     "Fringe width = lambda D / d"
    ],
    [
     "Diffraction is bending of light around edges and through narrow openings. Single slit diffraction gives central maximum wider and brighter than side maxima. Width of central maximum increases when slit is narrower or wavelength larger. Diffraction limits resolving power of optical instruments.",
     "Diffraction: narrower slit, wider pattern"
    ],
    [
     "Polarisation shows light is transverse wave. Polarised light vibrates in one plane only, unlike unpolarised light. Polaroid filters pass one vibration direction and block perpendicular one. Brewster's law gives polarising angle where reflected light is completely polarised.",
     "Polarisation proves transverse nature"
    ],
    [
     "Interference and diffraction both come from superposition, but sources differ. Interference uses few coherent sources, diffraction uses continuous wavefront parts. In double slit pattern, interference fringes lie inside diffraction envelope. Both confirm wave nature, while polarisation confirms transverse character.",
     "Interference plus diffraction in double slit"
    ]
   ],
   "quiz": [
    [
     "Fringe width in Young's experiment increases when:",
     [
      "Slit separation increases",
      "Wavelength increases",
      "Screen distance decreases",
      "Frequency increases"
     ],
     1,
     "Beta = lambda D/d, so larger wavelength gives wider fringes. Trick: red light fringes wider than blue."
    ],
    [
     "Polarisation of light proves that light waves are:",
     [
      "Longitudinal",
      "Transverse",
      "Stationary",
      "Mechanical"
     ],
     1,
     "Only transverse waves can be polarised. Trick: polarisation means transverse vibration."
    ]
   ],
   "sections": [
    [
     "Huygens principle",
     "Huygens imagined wavefront spreading by tiny wavelets from each point. Drawing common tangent to wavelets gives next wavefront position. This construction derives laws of reflection and refraction. It treats light as wave rather than stream of particles."
    ],
    [
     "Coherence and interference",
     "Two independent lamps cannot give steady interference because phase relation keeps changing. Coherent sources maintain constant phase difference, so bright and dark places stay fixed. Where crests meet crests brightness adds, where crest meets trough darkness results. Energy is redistributed, not destroyed."
    ],
    [
     "Young's double slit",
     "Young passed light through two close slits acting as coherent sources. Screen showed alternate bright and dark fringes, impossible for simple particle picture. Fringe width formula lets wavelength of light be measured. Central fringe is bright because path difference there is zero."
    ],
    [
     "Diffraction at single slit",
     "Even one narrow slit spreads light into pattern with broad central maximum. Different parts of slit act as sources interfering with each other. Narrower slit spreads pattern more, opposite to everyday shadow expectation. This spreading limits how sharply telescopes and microscopes can resolve details."
    ],
    [
     "Polarisation",
     "Ordinary light vibrates in all planes perpendicular to travel. Polaroid selects one plane, reducing intensity. Two crossed polaroids block light almost completely. Polarised sunglasses cut glare, and Brewster angle reflection is fully polarised."
    ],
    [
     "Putting wave optics together",
     "Interference, diffraction and polarisation together establish wave nature and transverse character of light. Real double slit pattern combines both interference fringes and diffraction envelope. These ideas are used in holography, coatings and optical instruments. Later quantum theory adds photon picture without cancelling wave behaviour."
    ]
   ],
   "remember": "Huygens principle, interference, diffraction and polarisation establish light as a transverse wave, with fringe width lambda D/d in Young's experiment.",
   "doubts": [
    [
     "Why do two separate bulbs not show interference fringes?",
     "They are not coherent; phase difference changes randomly and pattern washes out."
    ],
    [
     "Why is central fringe bright in Young's experiment?",
     "Path difference from both slits to centre is zero, giving constructive interference."
    ],
    [
     "Why does narrower slit give wider diffraction pattern?",
     "Spreading is greater when opening is comparable to or smaller than wavelength."
    ],
    [
     "Can sound be polarised?",
     "No, sound in air is longitudinal, and only transverse waves can be polarised."
    ],
    [
     "What happens with crossed polaroids?",
     "Second polaroid blocks vibration passed by first, so almost no light emerges."
    ]
   ],
   "mindmap": {
    "t": "Wave Optics",
    "k": [
     {
      "t": "Huygens",
      "k": [
       {
        "t": "Wavefront"
       },
       {
        "t": "Secondary wavelets"
       },
       {
        "t": "Reflection, refraction"
       }
      ]
     },
     {
      "t": "Interference",
      "k": [
       {
        "t": "Coherent sources"
       },
       {
        "t": "Bright and dark fringes"
       },
       {
        "t": "Path difference"
       }
      ]
     },
     {
      "t": "Young's experiment",
      "k": [
       {
        "t": "Double slit"
       },
       {
        "t": "Fringe width formula"
       },
       {
        "t": "Wavelength measure"
       }
      ]
     },
     {
      "t": "Diffraction",
      "k": [
       {
        "t": "Single slit"
       },
       {
        "t": "Central maximum"
       },
       {
        "t": "Resolving limit"
       }
      ]
     },
     {
      "t": "Polarisation",
      "k": [
       {
        "t": "Transverse proof"
       },
       {
        "t": "Polaroid"
       },
       {
        "t": "Brewster's law"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Interference (wave propagation) (Wikipedia)",
     "https://en.wikipedia.org/wiki/Interference_(wave_propagation)"
    ]
   ]
  },
  {
   "title": "11: Dual Nature of Radiation and Matter",
   "points": [
    [
     "Photoelectric effect is emission of electrons from metal surface when light of suitable frequency falls on it. Emission is almost instantaneous. Number of electrons depends on intensity, but their maximum kinetic energy depends on frequency. Below threshold frequency no emission occurs however intense the light.",
     "Photoelectric: frequency decides energy, intensity decides number"
    ],
    [
     "Einstein explained photoelectric effect using photons, packets of light energy E = h nu. One photon gives its energy to one electron. Part of energy overcomes work function of metal and rest becomes kinetic energy, Kmax = h nu - phi-zero. This explained threshold frequency and instant emission.",
     "Einstein: Kmax = h nu - work function"
    ],
    [
     "Wave theory of light could not explain photoelectric observations. It predicted energy should depend on intensity and emission should take time to accumulate. Experiments showed opposite behaviour. Photon picture resolved these contradictions.",
     "Wave theory failed photoelectric tests"
    ],
    [
     "de Broglie proposed matter waves: moving particles also have wave nature. Wavelength lambda equals h divided by momentum p. For everyday objects wavelength is negligibly small, so wave nature is not noticed. For electrons it is measurable and useful.",
     "de Broglie lambda = h / p"
    ],
    [
     "Davisson and Germer experiment showed electrons diffract from crystal like waves. This confirmed de Broglie hypothesis experimentally. Electron microscopes use wave nature and short wavelength of electrons for high resolution. Matter waves are probability waves in quantum description.",
     "Electron diffraction confirms matter waves"
    ],
    [
     "Dual nature means radiation and matter show both wave and particle behaviour. Which behaviour appears depends on experiment performed. Light interferes like wave but exchanges energy like photons. Electrons diffract like waves but hit screen as particles.",
     "Both wave and particle, depending on experiment"
    ]
   ],
   "quiz": [
    [
     "In photoelectric effect, increasing intensity of light above threshold increases:",
     [
      "Maximum kinetic energy",
      "Number of electrons emitted",
      "Threshold frequency",
      "Work function"
     ],
     1,
     "Intensity means more photons, so more electrons, but energy per electron depends on frequency. Trick: intensity counts, frequency energises."
    ],
    [
     "de Broglie wavelength of a particle increases when its momentum:",
     [
      "Increases",
      "Decreases",
      "Stays same",
      "Becomes zero only"
     ],
     1,
     "Lambda = h/p, so smaller momentum gives larger wavelength. Trick: slow particle, longer wave."
    ]
   ],
   "sections": [
    [
     "Photoelectric observations",
     "Shining ultraviolet light on metal ejects electrons, but red light may fail however bright. Brighter suitable light ejects more electrons, not faster ones. Higher frequency light ejects faster electrons. Emission starts without measurable delay."
    ],
    [
     "Einstein photon explanation",
     "Einstein treated light as stream of photons each with energy h nu. Electron absorbs one photon completely. If photon energy exceeds work function, electron escapes with leftover as kinetic energy. Below threshold, single photon lacks enough energy and no emission occurs."
    ],
    [
     "Why wave theory failed",
     "Classical wave spreads energy over wavefront, so electron should need time to collect enough energy. It also predicted brighter light should give faster electrons. Neither matched experiment. Photon model matched all observations and supported quantum idea."
    ],
    [
     "de Broglie matter waves",
     "de Broglie reasoned if light waves behave as particles, particles may behave as waves. He gave wavelength h divided by momentum. A cricket ball wavelength is absurdly tiny, so no diffraction is seen. Electrons have measurable wavelength comparable to crystal spacing."
    ],
    [
     "Davisson-Germer confirmation",
     "Electrons scattered from nickel crystal formed diffraction pattern like X-rays. Peak positions matched de Broglie wavelength prediction. This direct evidence established matter waves. Electron microscope exploits short electron wavelength for magnifying tiny structures."
    ],
    [
     "Meaning of duality",
     "Duality does not mean classical wave and particle at same time in same sense. Experiments reveal one aspect or other. Quantum mechanics unifies both through probability amplitude. This chapter marks shift from classical to modern physics."
    ]
   ],
   "remember": "Photoelectric effect proves photon nature of light, de Broglie waves and electron diffraction prove wave nature of matter.",
   "doubts": [
    [
     "Why does bright red light fail to eject electrons from some metals?",
     "Each red photon has energy below work function, and increasing number of photons does not increase energy per photon."
    ],
    [
     "What is work function?",
     "Minimum energy needed to remove an electron from metal surface."
    ],
    [
     "Why is matter wave of a moving car not observed?",
     "Its momentum is huge, so de Broglie wavelength is extremely tiny."
    ],
    [
     "What did Davisson-Germer experiment prove?",
     "Electrons diffract like waves, confirming de Broglie hypothesis."
    ],
    [
     "Does higher intensity change stopping potential?",
     "No, stopping potential depends on frequency through maximum kinetic energy."
    ]
   ],
   "mindmap": {
    "t": "Dual Nature",
    "k": [
     {
      "t": "Photoelectric effect",
      "k": [
       {
        "t": "Threshold frequency"
       },
       {
        "t": "Instant emission"
       },
       {
        "t": "Intensity effect"
       }
      ]
     },
     {
      "t": "Photon model",
      "k": [
       {
        "t": "E = h nu"
       },
       {
        "t": "Work function"
       },
       {
        "t": "Kmax equation"
       }
      ]
     },
     {
      "t": "Wave failure",
      "k": [
       {
        "t": "Energy accumulation"
       },
       {
        "t": "Intensity prediction"
       },
       {
        "t": "Contradiction"
       }
      ]
     },
     {
      "t": "Matter waves",
      "k": [
       {
        "t": "de Broglie lambda = h/p"
       },
       {
        "t": "Electron diffraction"
       },
       {
        "t": "Electron microscope"
       }
      ]
     },
     {
      "t": "Duality",
      "k": [
       {
        "t": "Wave behaviour"
       },
       {
        "t": "Particle behaviour"
       },
       {
        "t": "Experiment decides"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Photoelectric effect (Wikipedia)",
     "https://en.wikipedia.org/wiki/Photoelectric_effect"
    ]
   ]
  },
  {
   "title": "12: Atoms",
   "points": [
    [
     "Rutherford alpha scattering showed atom has tiny dense positively charged nucleus. Most alpha particles passed through gold foil, few deflected strongly. Electrons revolve around nucleus in mostly empty atom. Classical theory predicted revolving electrons should radiate energy and spiral into nucleus, which does not happen.",
     "Gold foil: tiny dense nucleus"
    ],
    [
     "Bohr model placed electrons in certain stable orbits without radiating. Angular momentum in allowed orbits is quantised in multiples of h/(2 pi). Electron emits or absorbs photon only when jumping between orbits. Photon energy equals difference of orbit energies.",
     "Bohr: stable orbits, jumps give photons"
    ],
    [
     "For hydrogen atom, Bohr theory gives definite radii and energies for orbits. Ground state energy is about -13.6 electron volt, and energy rises towards zero for higher orbits. Negative energy means electron is bound to nucleus. Ionisation energy of hydrogen is about 13.6 electron volt.",
     "Hydrogen ground energy about -13.6 eV"
    ],
    [
     "Hydrogen spectrum consists of series of lines. Lyman series lies in ultraviolet, Balmer series in visible region, and Paschen series in infrared. Each series corresponds to electron falling to a particular lower orbit. Line positions match Bohr energy differences.",
     "Lyman UV, Balmer visible, Paschen infrared"
    ],
    [
     "Excitation means electron jumps to higher orbit by absorbing energy. De-excitation emits photon when electron falls back. Atoms in ground state are most stable. Continuous energy input can ionise atom by removing electron completely.",
     "Excitation up, emission down"
    ],
    [
     "Bohr model succeeded for hydrogen but has limitations. It fails for multi-electron atoms and fine details of spectra. It does not explain intensities of spectral lines fully. Quantum mechanics later gave fuller description with orbitals and probability.",
     "Bohr works for hydrogen, limited beyond"
    ]
   ],
   "quiz": [
    [
     "Ground state energy of hydrogen atom is about:",
     [
      "13.6 eV",
      "-13.6 eV",
      "0 eV",
      "-3.4 eV"
     ],
     1,
     "Bound electron has negative total energy, about -13.6 eV in ground state. Trick: bound means negative."
    ],
    [
     "Balmer series of hydrogen lies in:",
     [
      "Ultraviolet",
      "Visible",
      "Infrared",
      "X-ray"
     ],
     1,
     "Balmer lines are in visible region. Trick: Balmer is the one we can see."
    ]
   ],
   "sections": [
    [
     "Rutherford nuclear atom",
     "Alpha particles fired at thin gold foil mostly went straight through. Rare large deflections showed positive charge and mass concentrated in tiny nucleus. Atom is mostly empty space. But classical electromagnetism said orbiting electron should lose energy and collapse."
    ],
    [
     "Bohr postulates",
     "Bohr kept nuclear atom but added quantum rules. Electrons occupy only allowed stable orbits and do not radiate there. Radiation occurs only in jumps between orbits as photons. Angular momentum quantisation selected allowed orbits."
    ],
    [
     "Hydrogen energies",
     "Bohr calculation gives energy levels crowding closer as orbit number increases. Ground state about -13.6 eV is lowest and most tightly bound. Supplying about 13.6 eV frees electron completely, ionising atom. Excited states have higher, less negative energies."
    ],
    [
     "Spectral series",
     "When electrons fall to first orbit, Lyman ultraviolet lines appear. Falls to second orbit give Balmer visible lines. Falls to third orbit give Paschen infrared lines. Each line frequency matches energy difference divided by Planck constant."
    ],
    [
     "Excitation and ionisation",
     "Heating, collisions or absorbing photons can excite electrons to higher orbits. Excited atom soon returns downwards emitting light. If enough energy is supplied electron escapes and atom becomes ion. Spectral lines are fingerprints of elements."
    ],
    [
     "Limits of Bohr model",
     "Bohr model explained hydrogen spectrum impressively. It could not handle atoms with many electrons or relative brightness of lines. It mixed classical orbits with quantum rules uneasily. Modern quantum mechanics replaced fixed orbits with probability orbitals."
    ]
   ],
   "remember": "Rutherford found nucleus, Bohr quantised orbits explaining hydrogen spectrum with ground energy about -13.6 eV, within limits for multi-electron atoms.",
   "doubts": [
    [
     "Why does electron not spiral into nucleus in Bohr model?",
     "Bohr postulated allowed orbits are stable and electron does not radiate while in them."
    ],
    [
     "Why is hydrogen ground energy negative?",
     "Electron is bound; energy must be supplied to free it to zero energy at infinity."
    ],
    [
     "Which series is visible?",
     "Balmer series."
    ],
    [
     "What is ionisation energy?",
     "Minimum energy needed to remove electron completely from atom in ground state."
    ],
    [
     "Why does Bohr model fail for helium?",
     "Electron-electron interactions in multi-electron atoms are not handled by simple model."
    ]
   ],
   "mindmap": {
    "t": "Atoms",
    "k": [
     {
      "t": "Rutherford",
      "k": [
       {
        "t": "Alpha scattering"
       },
       {
        "t": "Tiny nucleus"
       },
       {
        "t": "Mostly empty"
       }
      ]
     },
     {
      "t": "Bohr model",
      "k": [
       {
        "t": "Stable orbits"
       },
       {
        "t": "Quantised angular momentum"
       },
       {
        "t": "Photon jumps"
       }
      ]
     },
     {
      "t": "Hydrogen levels",
      "k": [
       {
        "t": "Ground -13.6 eV approx"
       },
       {
        "t": "Ionisation"
       },
       {
        "t": "Excitation"
       }
      ]
     },
     {
      "t": "Spectra",
      "k": [
       {
        "t": "Lyman ultraviolet"
       },
       {
        "t": "Balmer visible"
       },
       {
        "t": "Paschen infrared"
       }
      ]
     },
     {
      "t": "Limitations",
      "k": [
       {
        "t": "Multi-electron failure"
       },
       {
        "t": "Line intensities"
       },
       {
        "t": "Quantum mechanics later"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Bohr model (Wikipedia)",
     "https://en.wikipedia.org/wiki/Bohr_model"
    ]
   ]
  },
  {
   "title": "13: Nuclei",
   "points": [
    [
     "Nucleus contains protons and neutrons, together called nucleons. Atomic number Z is number of protons and mass number A is total nucleons. Isotopes have same Z but different A, while isobars have same A but different Z. Nuclear size is extremely small compared to atom, and nuclear density is very high.",
     "Z protons, A nucleons; isotopes same Z"
    ],
    [
     "Nuclear force binds nucleons strongly despite proton repulsion. It is short-ranged, attractive, and nearly same between proton-proton, neutron-neutron and proton-neutron pairs. It saturates, meaning nucleon interacts mainly with near neighbours. This explains roughly constant nuclear density.",
     "Nuclear force: strong, short range, saturates"
    ],
    [
     "Mass of nucleus is less than sum of masses of separate nucleons. This difference is mass defect, converted to binding energy by E = delta m c^2. Binding energy per nucleon shows how tightly nucleus is bound. It is highest for medium nuclei around iron region.",
     "Mass defect becomes binding energy"
    ],
    [
     "Binding energy per nucleon curve guides nuclear reactions. Light nuclei fuse to form heavier nucleus releasing energy, as in Sun. Heavy nuclei split in fission releasing energy, as in reactors. Both move towards more tightly bound medium nuclei.",
     "Fusion light, fission heavy, both release energy"
    ],
    [
     "Radioactivity is spontaneous decay of unstable nuclei emitting alpha, beta or gamma radiation. Alpha is helium nucleus, beta is electron or positron from nucleus, gamma is high-energy photon. Decay follows exponential law with half-life, time for half nuclei to decay. Activity decreases with time and is measured in becquerel.",
     "Alpha, beta, gamma; half-life decay"
    ],
    [
     "Nuclear fission of uranium can sustain chain reaction when neutrons released cause further fissions. Controlled chain reaction in reactor generates electricity, with moderator slowing neutrons and control rods absorbing excess. Uncontrolled chain reaction is explosive. Fusion needs very high temperature to overcome proton repulsion.",
     "Reactor: controlled fission chain reaction"
    ]
   ],
   "quiz": [
    [
     "Isotopes of an element have same number of:",
     [
      "Neutrons",
      "Protons",
      "Nucleons",
      "Mass number"
     ],
     1,
     "Isotopes share atomic number Z, number of protons, but differ in neutrons. Trick: isotope same element, same protons."
    ],
    [
     "Binding energy per nucleon is maximum roughly for nuclei near:",
     [
      "Hydrogen",
      "Iron region",
      "Uranium",
      "Helium only"
     ],
     1,
     "Medium nuclei near iron are most tightly bound per nucleon. Trick: iron peak of binding curve."
    ]
   ],
   "sections": [
    [
     "Composition of nucleus",
     "Protons carry positive charge and neutrons are neutral, both with similar mass. Number of protons decides element identity. Changing neutron number gives isotopes with same chemistry but different mass. Nuclear radius grows slowly with mass number, keeping density nearly constant."
    ],
    [
     "Nuclear force",
     "Protons repel electrically, yet nuclei hold together, so stronger attractive nuclear force must act at short distances. It acts equally between all nucleon pairs approximately. Because it is short-ranged, each nucleon binds mainly to neighbours. This saturation keeps binding energy per nucleon roughly constant."
    ],
    [
     "Mass defect and binding energy",
     "Careful mass measurements show nucleus weighs less than its parts. Missing mass appears as binding energy holding nucleus together. Einstein relation E = delta m c^2 converts mass defect to energy. Larger binding energy per nucleon means more stable nucleus."
    ],
    [
     "Binding curve, fission, fusion",
     "Plotting binding energy per nucleon against mass number rises steeply, peaks near iron, then slowly falls. Joining light nuclei moves up curve releasing energy in fusion. Splitting heavy nuclei also moves up curve releasing energy in fission. Stars shine by fusion, reactors use fission."
    ],
    [
     "Radioactivity and half-life",
     "Unstable nuclei decay spontaneously without external influence. Alpha decay reduces mass number by four, beta decay changes element without changing mass number, gamma decay releases energy only. After each half-life, half remaining nuclei decay on average. Half-lives range from fractions of second to billions of years."
    ],
    [
     "Chain reaction and reactor",
     "Fission of uranium releases neutrons that can split more nuclei. If exactly controlled, steady power results in reactor. Moderator slows neutrons to increase fission chance, control rods absorb neutrons to regulate rate. Fusion reactors aim to copy Sun process but need extreme temperatures."
    ]
   ],
   "remember": "Nuclei are bound by strong short-range force, mass defect gives binding energy, and radioactivity, fission and fusion follow binding energy curve.",
   "doubts": [
    [
     "Why is nuclear density almost same for all nuclei?",
     "Nuclear volume grows in proportion to number of nucleons, so mass per volume stays roughly constant."
    ],
    [
     "Why does beta decay change element?",
     "Neutron converts to proton or vice versa, changing atomic number Z."
    ],
    [
     "What is half-life?",
     "Time in which half of radioactive nuclei present decay."
    ],
    [
     "Why does fusion need very high temperature?",
     "Nuclei must overcome strong electrostatic repulsion to come within nuclear force range."
    ],
    [
     "Why is iron region most stable?",
     "Binding energy per nucleon is maximum there."
    ]
   ],
   "mindmap": {
    "t": "Nuclei",
    "k": [
     {
      "t": "Composition",
      "k": [
       {
        "t": "Protons and neutrons"
       },
       {
        "t": "Isotopes, isobars"
       },
       {
        "t": "High density"
       }
      ]
     },
     {
      "t": "Nuclear force",
      "k": [
       {
        "t": "Strong"
       },
       {
        "t": "Short range"
       },
       {
        "t": "Saturates"
       }
      ]
     },
     {
      "t": "Binding energy",
      "k": [
       {
        "t": "Mass defect"
       },
       {
        "t": "E = delta m c^2"
       },
       {
        "t": "Per nucleon curve"
       }
      ]
     },
     {
      "t": "Radioactivity",
      "k": [
       {
        "t": "Alpha beta gamma"
       },
       {
        "t": "Half-life"
       },
       {
        "t": "Exponential decay"
       }
      ]
     },
     {
      "t": "Reactions",
      "k": [
       {
        "t": "Fission chain"
       },
       {
        "t": "Fusion in stars"
       },
       {
        "t": "Reactor control"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Atomic nucleus (Wikipedia)",
     "https://en.wikipedia.org/wiki/Atomic_nucleus"
    ]
   ]
  },
  {
   "title": "14: Semiconductor Electronics",
   "points": [
    [
     "Semiconductors have conductivity between conductors and insulators. Pure silicon and germanium are intrinsic semiconductors with equal electrons and holes. Conductivity increases with temperature as more electron-hole pairs are generated. Energy band gap in semiconductors is small compared to insulators.",
     "Semiconductor: middle conductivity, small band gap"
    ],
    [
     "Doping adds tiny impurity to control conductivity. Pentavalent impurity gives n-type semiconductor with electrons as majority carriers. Trivalent impurity gives p-type with holes as majority carriers. Doped semiconductors are called extrinsic.",
     "n-type electrons majority, p-type holes majority"
    ],
    [
     "A p-n junction forms when p-type and n-type materials join. Diffusion creates depletion region with barrier potential opposing further flow. Forward bias reduces barrier and allows large current. Reverse bias increases barrier and allows only tiny current.",
     "Forward bias conducts, reverse bias blocks"
    ],
    [
     "A p-n junction diode acts as rectifier converting AC to DC. Half-wave rectifier uses one diode, full-wave uses arrangement to use both halves. Filter capacitor smooths output. Diode characteristic curve shows sharp rise after knee voltage in forward bias.",
     "Diode rectifier: AC to DC"
    ],
    [
     "Special diodes have useful applications. Zener diode in reverse breakdown maintains nearly constant voltage, used as voltage regulator. LED emits light when forward biased. Photodiode detects light and solar cell converts sunlight directly to electricity.",
     "Zener regulates, LED emits, solar cell generates"
    ],
    [
     "Logic gates are building blocks of digital circuits. OR gate output is high if any input is high, AND gate only if all inputs high, NOT gate inverts input. NAND and NOR are universal gates from which other gates can be built. Truth tables describe gate behaviour completely.",
     "AND all, OR any, NOT invert"
    ]
   ],
   "quiz": [
    [
     "In n-type semiconductor, majority charge carriers are:",
     [
      "Holes",
      "Electrons",
      "Protons",
      "Ions"
     ],
     1,
     "Pentavalent doping supplies extra electrons as majority carriers. Trick: n for negative electron carriers."
    ],
    [
     "A Zener diode is mainly used as:",
     [
      "Rectifier only",
      "Voltage regulator",
      "Amplifier",
      "Oscillator"
     ],
     1,
     "Zener breakdown keeps voltage nearly constant, regulating output. Trick: Zener holds voltage steady."
    ]
   ],
   "sections": [
    [
     "Intrinsic semiconductors",
     "In pure silicon each atom shares bonds with neighbours. Heat can break bonds creating free electron and hole pair. Both carriers contribute to current. Raising temperature creates more pairs, so conductivity increases, opposite to metals."
    ],
    [
     "Doping: n-type and p-type",
     "Adding phosphorus-like pentavalent impurity donates extra electrons, making n-type material. Adding boron-like trivalent impurity creates holes, making p-type material. Tiny doping changes conductivity greatly. Majority and minority carriers are clearly defined in each type."
    ],
    [
     "p-n junction and bias",
     "At junction electrons and holes diffuse and recombine leaving depletion region. Built-in barrier stops further diffusion in equilibrium. Forward bias lowers barrier so current flows easily. Reverse bias raises barrier and only small minority current flows until breakdown."
    ],
    [
     "Diode as rectifier",
     "Diode conducts mainly in one direction, ideal for converting AC to pulsating DC. Half-wave rectifier wastes one half cycle. Full-wave rectifier uses both halves for better output. Capacitor filter fills gaps to smooth voltage."
    ],
    [
     "Special purpose diodes",
     "Zener diode is designed to operate in reverse breakdown safely at fixed voltage. LED materials emit photons when electrons recombine with holes. Photodiode current increases with light falling on junction. Solar cell is large junction generating voltage from sunlight without bias."
    ],
    [
     "Logic gates",
     "Digital circuits work with two levels, high and low, treated as 1 and 0. AND, OR and NOT are basic gates defined by truth tables. Combining gates builds adders, memory and processors. NAND and NOR alone can realise any logic function, hence universal gates."
    ]
   ],
   "remember": "Doping creates n-type and p-type semiconductors, p-n junction diode rectifies and regulates, special diodes emit or detect light, and logic gates build digital circuits.",
   "doubts": [
    [
     "Why does semiconductor conductivity increase with temperature?",
     "More electron-hole pairs are generated thermally."
    ],
    [
     "What is depletion region?",
     "Region near junction emptied of mobile carriers, containing barrier potential."
    ],
    [
     "Why does diode rectify?",
     "It conducts strongly in forward bias and negligibly in reverse bias."
    ],
    [
     "How does LED produce light?",
     "Forward bias recombination of electrons and holes releases energy as photons."
    ],
    [
     "Why are NAND and NOR called universal gates?",
     "Any other logic gate can be built using only NAND gates or only NOR gates."
    ]
   ],
   "mindmap": {
    "t": "Semiconductor Electronics",
    "k": [
     {
      "t": "Basics",
      "k": [
       {
        "t": "Intrinsic semiconductor"
       },
       {
        "t": "Band gap"
       },
       {
        "t": "Electron-hole pairs"
       }
      ]
     },
     {
      "t": "Doping",
      "k": [
       {
        "t": "n-type electrons"
       },
       {
        "t": "p-type holes"
       },
       {
        "t": "Extrinsic"
       }
      ]
     },
     {
      "t": "p-n junction",
      "k": [
       {
        "t": "Depletion region"
       },
       {
        "t": "Forward bias"
       },
       {
        "t": "Reverse bias"
       }
      ]
     },
     {
      "t": "Applications",
      "k": [
       {
        "t": "Rectifier"
       },
       {
        "t": "Zener regulator"
       },
       {
        "t": "LED, solar cell"
       }
      ]
     },
     {
      "t": "Logic gates",
      "k": [
       {
        "t": "AND OR NOT"
       },
       {
        "t": "Truth tables"
       },
       {
        "t": "Universal gates"
       }
      ]
     }
    ]
   },
   "links": [
    [
     "Official NCERT book",
     "https://ncert.nic.in/textbook.php"
    ],
    [
     "Semiconductor (Wikipedia)",
     "https://en.wikipedia.org/wiki/Semiconductor"
    ]
   ]
  }
 ]
};
