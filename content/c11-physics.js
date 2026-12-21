/* Daily CA per-book content — loaded on demand by loadBook(). Prefix/point IDs must never change. */
window.BOOK_CONTENT=window.BOOK_CONTENT||{};
window.BOOK_CONTENT["c11-physics"]={
 "id": "c11-physics",
 "cls": "Class 11",
 "subject": "Physics",
 "title": "Physics Part 1 + Part 2",
 "edition": "foundation",
 "prefix": "c11-physics",
 "si": 0,
 "cat": "SCIENCE",
 "color": "#1565c0",
 "icon": "⚛️",
 "chapters": [
  {
   "title": "1: Units and Measurement",
   "points": [
    [
     "Physics measures physical quantities such as length, mass and time, and every measurement needs a number together with a unit. The SI system is the international standard, with base units like metre for length, kilogram for mass and second for time. Other quantities, such as velocity and force, get derived units built from the base units. Using one common system lets scientists everywhere compare results without confusion.",
     "Number + unit; SI is the common language"
    ],
    [
     "Very large and very small quantities are written with prefixes and powers of ten. Kilo means a thousand times, milli means one-thousandth, and micro means one-millionth of the base unit. Distances to stars are huge, so astronomers also use units like the light year, the distance light travels in one year. Choosing a sensible unit keeps numbers short and easy to read.",
     "kilo = 10^3, milli = 10^-3, micro = 10^-6"
    ],
    [
     "No measurement is perfectly exact, so we describe its uncertainty as error. Absolute error is the difference between measured and true value, while relative or percentage error compares that error with the true value. Errors can be systematic, from a faulty instrument or method, or random, from unpredictable small variations. Repeating measurements and taking the mean reduces random error.",
     "Repeat and average to cut random error"
    ],
    [
     "Significant figures show how precisely a measurement is known. They include all certain digits plus one estimated digit, and zeros matter depending on their position. In multiplication and division the answer keeps as many significant figures as the least precise measurement. In addition and subtraction the answer keeps the least number of decimal places among the values added.",
     "Answer cannot be more precise than the data"
    ],
    [
     "Dimensions tell us what a quantity is built from, using mass M, length L and time T as basic building blocks. Velocity, for example, is length divided by time, so its dimensions are [L T^-1]. Only quantities with the same dimensions can be added or equated, which is the principle of homogeneity. This makes dimensional analysis a quick check for whether a formula can possibly be correct.",
     "Same dimensions can only be added or equated"
    ],
    [
     "Dimensional analysis can also help derive relations between quantities when we guess which quantities matter. For a simple pendulum, using length and gravity gives a period proportional to the square root of length divided by g. But the method cannot find pure numbers like 2 pi, and it fails when a quantity depends on a sum of terms. It is a powerful checking tool, not a complete replacement for theory and experiment.",
     "Dimensions check formulas but miss pure numbers"
    ]
   ],
   "quiz": [
    [
     "Which of these is an SI base unit?",
     [
      "Newton",
      "Metre",
      "Joule",
      "Watt"
     ],
     1,
     "Metre is the SI base unit of length, while newton, joule and watt are derived units. Trick: base units are the building blocks, derived units are built from them."
    ],
    [
     "The dimensions of velocity are:",
     [
      "[M L T^-1]",
      "[L T^-1]",
      "[L T^-2]",
      "[M L^2 T^-2]"
     ],
     1,
     "Velocity is length divided by time, so its dimensions are [L T^-1]. Trick: write the definition first, then read off M, L and T."
    ]
   ],
   "sections": [
    [
     "Why units matter",
     "Saying a road is 5 long means nothing until we add kilometres or metres. A measurement is always a number multiplied by a unit, and the unit tells the size of the step we counted in. If everyone uses the same units, a result measured in one laboratory can be checked in another. That is why the world agreed on the SI system."
    ],
    [
     "The SI system",
     "SI has seven base units covering length, mass, time, electric current, temperature, amount of substance and luminous intensity. Every other unit, like the newton for force or joule for energy, is derived by combining base units. Prefixes such as kilo, centi and milli scale units by powers of ten. This decimal structure makes conversion simple, mostly by shifting the decimal point."
    ],
    [
     "Errors in measurement",
     "A faulty scale that always reads high gives systematic error, while shaky hands give random error that scatters readings around the true value. Accuracy means closeness to the true value, and precision means how closely repeated readings agree with each other. Percentage error expresses the error as a fraction of the true value, which helps judge whether it matters. Careful method, good instruments and repeated readings all improve a measurement."
    ],
    [
     "Significant figures",
     "When a ruler measures 12.3 cm, the last digit is estimated, so the length is known only to about a tenth of a centimetre. Significant figures record exactly this level of knowledge, no more and no less. Writing extra digits would pretend to a precision the instrument never gave. Rounding rules keep the final answer honest about its precision."
    ],
    [
     "Dimensions and homogeneity",
     "Dimensions ignore the unit chosen and show only the kind of quantity, built from mass, length, time and the other base quantities. An equation is dimensionally correct only if both sides have identical dimensions, because we cannot add metres to seconds. Checking dimensions quickly catches many algebra mistakes in formulas. Quantities like angles and pure numbers are dimensionless."
    ],
    [
     "Uses and limits of dimensional analysis",
     "If we suspect a quantity depends on a few others, equating dimensions on both sides can reveal the powers in the relation. The pendulum period and the speed of waves on a string can both be found this way up to a constant. But dimensionless constants and functions like sine or exponential cannot be obtained. Experiment or full theory must supply what dimensions cannot."
    ]
   ],
   "remember": "Measurement needs units, SI gives a common standard, errors and significant figures state precision honestly, and dimensional analysis checks and helps derive formulas.",
   "doubts": [
    [
     "Why can we not add 5 metres and 3 seconds?",
     "They are different kinds of quantity with different dimensions, and only like quantities can be added."
    ],
    [
     "What is the difference between accuracy and precision?",
     "Accuracy is closeness to the true value; precision is how closely repeated measurements agree with each other."
    ],
    [
     "Are trailing zeros in 2.500 significant?",
     "Yes, zeros after a decimal point following significant digits are significant, so 2.500 has four significant figures."
    ],
    [
     "Can dimensional analysis give the exact pendulum formula?",
     "It gives period proportional to sqrt(l/g), but the constant 2 pi must come from theory or experiment."
    ],
    [
     "Why is percentage error more useful than absolute error alone?",
     "It compares the error with the size of the quantity, so we can judge whether the error is large or small in relative terms."
    ]
   ],
   "mindmap": {
    "t": "Units and Measurement",
    "k": [
     {
      "t": "SI units",
      "k": [
       {
        "t": "Metre, kilogram, second"
       },
       {
        "t": "Derived units"
       },
       {
        "t": "Prefixes"
       }
      ]
     },
     {
      "t": "Errors",
      "k": [
       {
        "t": "Systematic error"
       },
       {
        "t": "Random error"
       },
       {
        "t": "Percentage error"
       }
      ]
     },
     {
      "t": "Significant figures",
      "k": [
       {
        "t": "Certain + estimated digit"
       },
       {
        "t": "Multiplication rule"
       },
       {
        "t": "Addition rule"
       }
      ]
     },
     {
      "t": "Dimensions",
      "k": [
       {
        "t": "M, L, T"
       },
       {
        "t": "Homogeneity"
       },
       {
        "t": "Dimensionless quantities"
       }
      ]
     },
     {
      "t": "Dimensional analysis",
      "k": [
       {
        "t": "Checking formulas"
       },
       {
        "t": "Deriving relations"
       },
       {
        "t": "Limits: no constants"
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
     "International System of Units (Wikipedia)",
     "https://en.wikipedia.org/wiki/International_System_of_Units"
    ]
   ]
  },
  {
   "title": "2: Motion in a Straight Line",
   "points": [
    [
     "Motion along a straight line is described by position, displacement, velocity and acceleration. Displacement is the change in position and can be positive, negative or zero, unlike distance which only adds up. Average velocity is total displacement divided by total time, while instantaneous velocity is the velocity at one moment. On a position-time graph, the slope gives velocity.",
     "Displacement can cancel; distance only adds"
    ],
    [
     "Acceleration tells how fast velocity changes with time. If velocity increases in the positive direction, acceleration is positive, and slowing down while moving positively gives negative acceleration. On a velocity-time graph, the slope gives acceleration and the area under the graph gives displacement. Uniform motion has constant velocity and zero acceleration.",
     "Slope of v-t graph = acceleration; area = displacement"
    ],
    [
     "For motion with constant acceleration, three equations link displacement, velocities, acceleration and time. They are v = u + a t, s = u t + (1/2) a t^2, and v^2 = u^2 + 2 a s, where u is initial velocity and v is final velocity. Choose the equation that contains the known quantities and the one unknown. These equations work only when acceleration stays constant.",
     "v = u + at; s = ut + half a t^2; v^2 = u^2 + 2as"
    ],
    [
     "A freely falling object near Earth accelerates downward at about g = 9.8 m/s^2, ignoring air resistance. This acceleration is the same for light and heavy objects when air drag is negligible. A ball thrown upward slows, stops for an instant at the top, then speeds up on the way down. At the highest point velocity is zero but acceleration is still g downward.",
     "Free fall: a = g downward, even at the top"
    ],
    [
     "Relative velocity compares the motion of one object as seen from another. If two trains move in the same direction, their relative speed is the difference of their speeds. If they move towards each other, the closing speed is the sum of their speeds. Choosing a clear frame of reference, usually the ground, prevents sign mistakes.",
     "Same direction subtract; opposite direction add"
    ],
    [
     "Graphs turn motion into a picture that is easy to read. A straight position-time graph means constant velocity, and a steeper line means faster motion. A curved position-time graph shows changing velocity, that is, acceleration. Reading slopes and areas carefully solves many problems without long calculations.",
     "Steeper x-t slope means faster motion"
    ]
   ],
   "quiz": [
    [
     "A car travels 100 m east then 100 m west back to the start. Its displacement is:",
     [
      "200 m",
      "100 m",
      "0 m",
      "50 m"
     ],
     2,
     "Displacement is final position minus initial position, and the car ends where it started, so displacement is zero. Trick: displacement cares only about start and end points."
    ],
    [
     "A ball thrown vertically up has, at its highest point:",
     [
      "Zero velocity and zero acceleration",
      "Zero velocity but acceleration g downward",
      "Maximum velocity",
      "Velocity equal to initial velocity"
     ],
     1,
     "At the top the ball momentarily stops, but gravity still pulls it down with acceleration g. Trick: velocity can be zero while acceleration is not."
    ]
   ],
   "sections": [
    [
     "Position, path and displacement",
     "To describe motion we first fix an origin and a positive direction on the line. Position tells where the object is, distance tells how much path it covered, and displacement tells the net change from start to finish. A round trip can have large distance but zero displacement. Signs carry direction, so they must be handled consistently."
    ],
    [
     "Velocity and speed",
     "Speed is distance per unit time and is always positive, while velocity is displacement per unit time and carries direction. Average velocity over a trip may be much smaller than average speed if the path bends back. Instantaneous velocity is found from the slope of the position-time graph at that moment. A speedometer shows speed, not velocity, because it ignores direction."
    ],
    [
     "Acceleration",
     "Acceleration is the rate of change of velocity, measured in m/s^2. A car speeding up, slowing down, or reversing all have acceleration because velocity is changing. The sign of acceleration must be read together with the sign of velocity to know whether the object speeds up or slows down. If velocity and acceleration have the same sign, speed increases."
    ],
    [
     "Equations of uniformly accelerated motion",
     "When acceleration is constant, velocity grows steadily and the three standard equations describe the motion completely. Each equation omits one quantity, so we pick the one that avoids the unknown we do not need. Signs for displacement, velocity and acceleration must follow the chosen positive direction. The equations are a compact summary of the definitions of velocity and acceleration."
    ],
    [
     "Free fall",
     "Galileo showed that, without air resistance, all objects fall with the same acceleration near Earth. This acceleration g is about 9.8 m/s^2 and points downward, whether the object is rising, at the top, or falling. Air resistance makes light, spread-out objects like feathers fall slower in everyday life. In vacuum, a feather and a coin fall together."
    ],
    [
     "Relative motion in one dimension",
     "Motion always looks different from different viewpoints. A passenger sees the train seat as stationary, while a person on the platform sees it rushing past. Relative velocity of A with respect to B is velocity of A minus velocity of B, with signs included. This idea explains why overtaking takes time and why head-on closing speeds are so high."
    ]
   ],
   "remember": "Straight-line motion is described by displacement, velocity and acceleration, linked by graphs and the constant-acceleration equations, with free fall as the key example.",
   "doubts": [
    [
     "Can displacement be greater than distance travelled?",
     "No. Displacement magnitude is at most the distance, with equality only for straight motion without turning back."
    ],
    [
     "What does the area under a velocity-time graph give?",
     "It gives the displacement during that time interval."
    ],
    [
     "Is negative acceleration always slowing down?",
     "No. It slows the object only if velocity is positive; if velocity is negative, negative acceleration increases speed."
    ],
    [
     "Why do heavy and light objects fall together in vacuum?",
     "Gravitational acceleration g is the same for all objects when air resistance is absent."
    ],
    [
     "When can we use v = u + a t?",
     "Only when acceleration is constant during the motion."
    ]
   ],
   "mindmap": {
    "t": "Motion in a Straight Line",
    "k": [
     {
      "t": "Describing motion",
      "k": [
       {
        "t": "Position and displacement"
       },
       {
        "t": "Distance vs displacement"
       },
       {
        "t": "Sign convention"
       }
      ]
     },
     {
      "t": "Velocity",
      "k": [
       {
        "t": "Average velocity"
       },
       {
        "t": "Instantaneous velocity"
       },
       {
        "t": "Slope of x-t graph"
       }
      ]
     },
     {
      "t": "Acceleration",
      "k": [
       {
        "t": "Rate of change of velocity"
       },
       {
        "t": "Slope of v-t graph"
       },
       {
        "t": "Area gives displacement"
       }
      ]
     },
     {
      "t": "Equations",
      "k": [
       {
        "t": "v = u + at"
       },
       {
        "t": "s = ut + half a t^2"
       },
       {
        "t": "v^2 = u^2 + 2as"
       }
      ]
     },
     {
      "t": "Special cases",
      "k": [
       {
        "t": "Free fall g"
       },
       {
        "t": "Relative velocity"
       },
       {
        "t": "Graph reading"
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
     "Kinematics (Wikipedia)",
     "https://en.wikipedia.org/wiki/Kinematics"
    ]
   ]
  },
  {
   "title": "3: Motion in a Plane",
   "points": [
    [
     "Quantities with both magnitude and direction, like displacement and velocity, are vectors, while scalars like mass and temperature have magnitude only. Vectors are added by the triangle or parallelogram law, placing arrows head to tail. Adding vectors is not simple addition of numbers, because direction matters. Two equal opposite vectors cancel completely and give a zero resultant.",
     "Vectors: magnitude + direction; add head to tail"
    ],
    [
     "A vector can be split into components along chosen axes, usually x and y. If a vector of magnitude A makes angle theta with the x-axis, its components are A cos theta and A sin theta. Components along perpendicular axes act independently, which makes plane motion much easier to handle. The magnitude is recovered by Pythagoras theorem from the components.",
     "Components: A cos theta and A sin theta"
    ],
    [
     "Projectile motion is motion under gravity alone after an object is thrown at an angle. Horizontal velocity stays constant because there is no horizontal acceleration, ignoring air resistance. Vertical motion is uniformly accelerated by g downward, like free fall. Combining the two gives the familiar curved parabolic path.",
     "Projectile: horizontal steady, vertical falls with g"
    ],
    [
     "For a projectile launched with speed u at angle theta, time of flight is 2 u sin theta / g and maximum height is (u sin theta)^2 / (2g). Horizontal range is u^2 sin(2 theta) / g, which is maximum at 45 degrees for launch and landing at the same level. Complementary angles, like 30 and 60 degrees, give the same range. These results assume no air resistance.",
     "Range maximum at 45 degrees (same level)"
    ],
    [
     "In uniform circular motion an object moves in a circle at constant speed, but its velocity direction keeps changing. This change needs centripetal acceleration directed towards the centre, of magnitude v^2 / r. Angular velocity omega is related to speed by v = omega r. The period is the time for one revolution and frequency is revolutions per second.",
     "Centripetal acceleration = v^2/r towards centre"
    ],
    [
     "Relative velocity in a plane is found by vector subtraction of velocities. A boat crossing a river must aim partly upstream to cancel the current and reach straight across. Rain appears slanted to a moving person because the rain velocity relative to the person combines both motions. Drawing the vector triangle first makes such problems clear.",
     "Relative velocity: subtract vectors, draw triangle first"
    ]
   ],
   "quiz": [
    [
     "For maximum range of a projectile landing at the launch level, the launch angle should be:",
     [
      "30 degrees",
      "45 degrees",
      "60 degrees",
      "90 degrees"
     ],
     1,
     "Range is u^2 sin(2 theta)/g, and sin(2 theta) is maximum at theta = 45 degrees. Trick: 45 degrees balances height and forward push."
    ],
    [
     "In uniform circular motion, centripetal acceleration is directed:",
     [
      "Along the tangent",
      "Away from the centre",
      "Towards the centre",
      "Downward always"
     ],
     2,
     "Velocity direction changes towards the centre of the circle, so acceleration points to the centre. Trick: centripetal means centre-seeking."
    ]
   ],
   "sections": [
    [
     "Scalars and vectors",
     "Temperature, mass and speed are fully described by a number, so they are scalars. Displacement, velocity, force and acceleration also need direction, so they are vectors drawn as arrows. Multiplying a vector by a positive number stretches it, and by a negative number reverses it. Equality of vectors requires equal magnitude and the same direction, wherever they are drawn."
    ],
    [
     "Adding vectors",
     "To add two vectors, place the tail of the second at the head of the first; the resultant runs from the first tail to the second head. The parallelogram law gives the same resultant as the diagonal. If vectors are perpendicular, Pythagoras gives the magnitude directly. Subtraction is addition of the reversed vector."
    ],
    [
     "Components of a vector",
     "Resolving a vector into x and y components turns a two-dimensional problem into two one-dimensional problems. Each component is found with cosine or sine of the angle, depending on which axis the angle is measured from. Motions along perpendicular axes do not interfere with each other. This independence is the key to projectile motion."
    ],
    [
     "Projectile motion",
     "A thrown ball keeps its horizontal velocity because gravity acts only vertically. Vertically it rises, slows to zero vertical velocity at the top, then falls faster and faster. Equal time intervals show equal horizontal steps but growing vertical steps. The path is a parabola, symmetric about the highest point when air resistance is neglected."
    ],
    [
     "Uniform circular motion",
     "Constant speed in a circle still means acceleration, because velocity direction rotates continuously. The acceleration points to the centre and has magnitude v^2/r, also written omega^2 r. A string whirling a stone provides the inward pull that keeps it circling. If the string breaks, the stone flies off along the tangent."
    ],
    [
     "Relative velocity in two dimensions",
     "The velocity of A relative to B is the vector difference of their velocities. River-boat and rain problems are solved by drawing this vector triangle and using components. To cross a river straight, the boat must head upstream enough to cancel the current component. The fastest crossing, by contrast, points straight across and drifts downstream."
    ]
   ],
   "remember": "Plane motion uses vectors and components; projectiles combine steady horizontal motion with vertical free fall, and circular motion needs centre-directed acceleration.",
   "doubts": [
    [
     "Can the resultant of two vectors be smaller than each vector?",
     "Yes, if they point partly or fully opposite, they can partly or completely cancel."
    ],
    [
     "At the top of a projectile path, is velocity zero?",
     "No, vertical velocity is zero but horizontal velocity remains, unless the throw was straight up."
    ],
    [
     "Why is uniform circular motion accelerated if speed is constant?",
     "Velocity direction changes continuously, and change of velocity means acceleration."
    ],
    [
     "What happens if the string whirling a stone breaks?",
     "The stone moves off along the tangent to the circle at that point."
    ],
    [
     "Why does rain look slanted from a moving vehicle?",
     "Because rain velocity relative to the moving observer is the vector difference of the two velocities."
    ]
   ],
   "mindmap": {
    "t": "Motion in a Plane",
    "k": [
     {
      "t": "Vectors",
      "k": [
       {
        "t": "Scalar vs vector"
       },
       {
        "t": "Triangle law"
       },
       {
        "t": "Parallelogram law"
       }
      ]
     },
     {
      "t": "Components",
      "k": [
       {
        "t": "A cos theta"
       },
       {
        "t": "A sin theta"
       },
       {
        "t": "Pythagoras"
       }
      ]
     },
     {
      "t": "Projectile",
      "k": [
       {
        "t": "Horizontal constant"
       },
       {
        "t": "Vertical free fall"
       },
       {
        "t": "Parabolic path"
       }
      ]
     },
     {
      "t": "Range and height",
      "k": [
       {
        "t": "Time of flight"
       },
       {
        "t": "Maximum height"
       },
       {
        "t": "45 degrees max range"
       }
      ]
     },
     {
      "t": "Circular motion",
      "k": [
       {
        "t": "Centripetal acceleration"
       },
       {
        "t": "v = omega r"
       },
       {
        "t": "Period and frequency"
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
     "Projectile motion (Wikipedia)",
     "https://en.wikipedia.org/wiki/Projectile_motion"
    ]
   ]
  },
  {
   "title": "4: Laws of Motion",
   "points": [
    [
     "Newton first law says an object keeps its state of rest or uniform straight-line motion unless a net external force acts. This resistance to change of motion is called inertia, and mass measures inertia. A passenger lurches forward when a bus brakes because the body tends to keep moving. The first law defines what force does: it changes motion, it does not maintain it.",
     "Inertia: motion continues unless force acts"
    ],
    [
     "Newton second law states that net force equals mass times acceleration, F = m a, or more generally the rate of change of momentum. Momentum is mass times velocity, so a heavy fast object is hard to stop. The same force gives a smaller acceleration to a larger mass. Force is measured in newtons, where 1 N gives 1 kg an acceleration of 1 m/s^2.",
     "F = ma; momentum p = mv"
    ],
    [
     "Newton third law says every action has an equal and opposite reaction on a different body. Walking works because the foot pushes the ground backward and the ground pushes the foot forward. Action and reaction never cancel because they act on different objects. A rocket moves by pushing gases backward, so the gases push the rocket forward.",
     "Action-reaction: equal, opposite, different bodies"
    ],
    [
     "When no external force acts, total momentum of a system stays constant, which is conservation of linear momentum. In a collision or explosion, momentum before equals momentum after. A gun recoils backward when the bullet goes forward so total momentum stays zero. This law follows from Newton laws and holds even when kinetic energy changes.",
     "No external force: total momentum conserved"
    ],
    [
     "Friction opposes relative sliding between surfaces in contact. Static friction adjusts up to a maximum, mu_s times normal reaction, and kinetic friction is usually slightly smaller. Friction lets us walk and lets vehicles grip the road, but it also wastes energy as heat. Rolling friction is much smaller than sliding friction, which is why wheels are useful.",
     "Friction up to mu_s N; enables walking and grip"
    ],
    [
     "Circular motion needs a net inward centripetal force, supplied by tension, friction, gravity or normal reaction as the case may be. A car on a level curved road relies on friction between tyres and road. Banking the road tilts the normal reaction so part of it points inward, reducing dependence on friction. If required inward force exceeds what is available, the object skids or leaves the circle.",
     "Centripetal force must be supplied by a real force"
    ]
   ],
   "quiz": [
    [
     "A net force of 10 N acts on a mass of 2 kg. Its acceleration is:",
     [
      "20 m/s^2",
      "5 m/s^2",
      "0.2 m/s^2",
      "12 m/s^2"
     ],
     1,
     "From F = ma, a = F/m = 10/2 = 5 m/s^2. Trick: acceleration is force shared over mass."
    ],
    [
     "Action and reaction forces do not cancel because they:",
     [
      "Are unequal",
      "Act on different bodies",
      "Act at different times",
      "Are always vertical"
     ],
     1,
     "The pair acts on two different bodies, so each body feels only one of them. Trick: same body cancels, different bodies do not."
    ]
   ],
   "sections": [
    [
     "Inertia and the first law",
     "Everyday experience suggests moving things naturally stop, but that is because friction and air resistance act on them. Remove those forces and motion continues unchanged, as a puck sliding on smooth ice nearly shows. Mass measures how strongly an object resists change in its motion. The first law also defines inertial frames, in which the laws hold in simple form."
    ],
    [
     "Momentum and the second law",
     "Momentum combines mass and velocity into one quantity that measures motion. Force is the rate at which momentum changes, which for constant mass becomes F = ma. Impulse, force multiplied by time, equals the change in momentum. Cushioning a fall increases the stopping time and so reduces the force."
    ],
    [
     "Action and reaction",
     "Forces always come in pairs between two interacting bodies. The Earth pulls a falling stone down, and the stone pulls the Earth up with the same force, though Earth hardly moves because of its huge mass. Swimming, walking and rocket flight all push something backward to move forward. Identifying the two bodies in a pair clears most confusion."
    ],
    [
     "Conservation of momentum",
     "Internal forces within a system come in action-reaction pairs and cannot change total momentum. Only an external force can do that, so an isolated system keeps its total momentum forever. Recoil, explosions and collisions are all analysed by equating momentum before and after. This works even when objects stick together and kinetic energy is lost."
    ],
    [
     "Friction in daily life",
     "Static friction holds a box until the push exceeds its maximum, then kinetic friction acts while it slides. The limiting friction is proportional to the normal reaction, with coefficient depending on the surfaces. Lubricants and ball bearings reduce friction where it wastes energy. But without friction we could not walk, write or drive."
    ],
    [
     "Dynamics of circular motion",
     "Moving in a circle requires acceleration towards the centre, so a net inward force of m v^2/r must act. That force is not a new kind of force; tension, friction, gravity or normal reaction provides it. On a banked road the tilted normal reaction supplies part of the inward force. Conical pendulums and vehicles on curves are standard applications."
    ]
   ],
   "remember": "Newton three laws link force, mass, acceleration and momentum; momentum is conserved without external force, and friction and centripetal force govern everyday motion.",
   "doubts": [
    [
     "If a book rests on a table, why is net force zero?",
     "Gravity pulls it down and the table pushes up with normal reaction; the two balance."
    ],
    [
     "Why does a gun recoil when fired?",
     "Bullet gains forward momentum, so the gun gains equal backward momentum to keep total momentum conserved."
    ],
    [
     "Is friction always harmful?",
     "No, walking, gripping and braking all depend on friction; it is harmful mainly when it wastes energy as heat."
    ],
    [
     "What provides centripetal force for a satellite?",
     "Earth gravity provides the inward force that keeps the satellite in orbit."
    ],
    [
     "Why do we fall forward when a bus brakes suddenly?",
     "Our body tends to keep moving forward due to inertia while the bus slows down."
    ]
   ],
   "mindmap": {
    "t": "Laws of Motion",
    "k": [
     {
      "t": "First law",
      "k": [
       {
        "t": "Inertia"
       },
       {
        "t": "Mass measures inertia"
       },
       {
        "t": "Inertial frame"
       }
      ]
     },
     {
      "t": "Second law",
      "k": [
       {
        "t": "F = ma"
       },
       {
        "t": "Momentum p = mv"
       },
       {
        "t": "Impulse"
       }
      ]
     },
     {
      "t": "Third law",
      "k": [
       {
        "t": "Action-reaction pairs"
       },
       {
        "t": "Different bodies"
       },
       {
        "t": "Rocket and walking"
       }
      ]
     },
     {
      "t": "Momentum conservation",
      "k": [
       {
        "t": "Isolated system"
       },
       {
        "t": "Recoil"
       },
       {
        "t": "Collisions"
       }
      ]
     },
     {
      "t": "Friction and circles",
      "k": [
       {
        "t": "Static and kinetic friction"
       },
       {
        "t": "mu_s N"
       },
       {
        "t": "Banked road"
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
     "Newton's laws of motion (Wikipedia)",
     "https://en.wikipedia.org/wiki/Newton%27s_laws_of_motion"
    ]
   ]
  },
  {
   "title": "5: Work, Energy and Power",
   "points": [
    [
     "Work is done when a force moves its point of application, and work equals force times displacement times cos theta, where theta is the angle between force and displacement. Work is a scalar and is measured in joules. If force is perpendicular to displacement, like gravity on a horizontally moving object, work done is zero. Work can be positive, negative or zero depending on the angle.",
     "W = F s cos theta; perpendicular force does no work"
    ],
    [
     "Kinetic energy is the energy of motion, equal to (1/2) m v^2 for a mass m moving at speed v. Doubling speed makes kinetic energy four times, because speed is squared. The work-energy theorem says net work done on an object equals its change in kinetic energy. This theorem often solves problems faster than using force and acceleration directly.",
     "KE = half m v^2; net work = change in KE"
    ],
    [
     "Potential energy is stored energy due to position or configuration. Near Earth, gravitational potential energy is m g h for height h above a chosen reference level. A stretched spring stores elastic potential energy (1/2) k x^2, where k is the spring constant and x is extension. Only changes in potential energy matter, so the reference level can be chosen for convenience.",
     "PE gravity = mgh; spring PE = half k x^2"
    ],
    [
     "Conservative forces, like gravity and spring force, do work that depends only on start and end points, not on the path. For such forces we can define potential energy, and mechanical energy, kinetic plus potential, stays constant if only conservative forces do work. Friction is non-conservative, and its work depends on path length and turns mechanical energy into heat. A sliding object that stops has lost mechanical energy but total energy is still conserved.",
     "Conservative: path independent; friction wastes KE as heat"
    ],
    [
     "Power is the rate of doing work, power equals work divided by time, measured in watts. One watt is one joule per second, and a kilowatt is a thousand watts. For a force moving an object, power also equals force times velocity when they are in the same direction. A powerful engine does the same work in less time.",
     "Power = work/time; 1 watt = 1 joule/second"
    ],
    [
     "In collisions, total momentum is conserved when external impulses are negligible. In an elastic collision kinetic energy is also conserved, as nearly happens with hard billiard balls. In an inelastic collision some kinetic energy becomes heat, sound or deformation, and in a perfectly inelastic collision objects stick together. Momentum conservation alone is enough to find final velocity when objects stick.",
     "Elastic: KE conserved; inelastic: KE partly lost"
    ]
   ],
   "quiz": [
    [
     "Work done by a force perpendicular to displacement is:",
     [
      "Maximum",
      "Zero",
      "Negative",
      "Equal to force times distance"
     ],
     1,
     "Work is F s cos theta and cos 90 degrees is zero, so perpendicular force does no work. Trick: only the component along motion counts."
    ],
    [
     "If the speed of an object is doubled, its kinetic energy becomes:",
     [
      "Double",
      "Half",
      "Four times",
      "Eight times"
     ],
     2,
     "Kinetic energy is (1/2) m v^2, so doubling v multiplies energy by 2 squared, that is four. Trick: speed is squared in KE."
    ]
   ],
   "sections": [
    [
     "Work and its sign",
     "Pushing a box along the floor does positive work, while friction opposing motion does negative work. Carrying a bag horizontally, gravity acts vertically and does no work on the bag, however tired the carrier feels. The angle between force and displacement decides the sign through cos theta. Work transfers energy from one form or body to another."
    ],
    [
     "Kinetic energy and the theorem",
     "A moving object can do work because of its motion, and that capacity is its kinetic energy. Net work done on it appears exactly as change in kinetic energy, whether speeding up or slowing down. Braking distance grows with the square of speed because kinetic energy does. This is why high speed is so dangerous in accidents."
    ],
    [
     "Potential energy",
     "Lifting a stone stores work as gravitational potential energy, recovered when the stone falls. Stretching a spring or drawing a bow stores elastic potential energy. Potential energy belongs to the system, like stone plus Earth, not to the stone alone. Choosing a reference level, often the ground, fixes the zero of potential energy."
    ],
    [
     "Conservation of mechanical energy",
     "A pendulum trades kinetic and potential energy back and forth, keeping their sum constant if friction is negligible. A roller coaster is fastest at the lowest point because potential energy has become kinetic. With friction, mechanical energy decreases, but the lost amount appears as heat and sound. Energy is never created or destroyed, only transformed."
    ],
    [
     "Power in machines",
     "Two motors may lift the same load through the same height, doing equal work, but the faster one is more powerful. Power ratings in watts or kilowatts tell how quickly energy is delivered. Electricity bills charge for energy used, in kilowatt-hours, not for power alone. Force times velocity gives the power needed to keep a vehicle moving against resistance."
    ],
    [
     "Collisions",
     "Collisions are brief interactions where internal forces are large and external impulses can be ignored, so momentum is conserved. Elastic collisions conserve kinetic energy too, and equal masses exchange velocities in a head-on elastic collision. Inelastic collisions lose kinetic energy to deformation and heat. Vehicle crumple zones use controlled deformation to reduce force on passengers."
    ]
   ],
   "remember": "Work transfers energy; kinetic and potential energy exchange under conservative forces, power measures rate of work, and collisions conserve momentum always and kinetic energy only when elastic.",
   "doubts": [
    [
     "Why does gravity do no work when we carry a bag horizontally?",
     "Gravity is perpendicular to horizontal displacement, so cos theta is zero."
    ],
    [
     "Where does kinetic energy go when friction stops a sliding box?",
     "It becomes heat energy in the surfaces, so total energy is still conserved."
    ],
    [
     "What is the difference between kilowatt and kilowatt-hour?",
     "Kilowatt is power, the rate; kilowatt-hour is energy, power multiplied by time."
    ],
    [
     "In a perfectly inelastic collision, what is conserved?",
     "Momentum is conserved, but kinetic energy is not; the objects stick together."
    ],
    [
     "Why is braking distance much longer at high speed?",
     "Kinetic energy grows with speed squared, so friction must do much more work to stop the vehicle."
    ]
   ],
   "mindmap": {
    "t": "Work, Energy and Power",
    "k": [
     {
      "t": "Work",
      "k": [
       {
        "t": "W = F s cos theta"
       },
       {
        "t": "Positive and negative"
       },
       {
        "t": "Joule"
       }
      ]
     },
     {
      "t": "Kinetic energy",
      "k": [
       {
        "t": "Half m v^2"
       },
       {
        "t": "Work-energy theorem"
       },
       {
        "t": "Speed squared"
       }
      ]
     },
     {
      "t": "Potential energy",
      "k": [
       {
        "t": "mgh"
       },
       {
        "t": "Spring half k x^2"
       },
       {
        "t": "Reference level"
       }
      ]
     },
     {
      "t": "Conservation",
      "k": [
       {
        "t": "Mechanical energy"
       },
       {
        "t": "Conservative forces"
       },
       {
        "t": "Friction and heat"
       }
      ]
     },
     {
      "t": "Power and collisions",
      "k": [
       {
        "t": "Power = work/time"
       },
       {
        "t": "Elastic collision"
       },
       {
        "t": "Inelastic collision"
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
     "Work (physics) (Wikipedia)",
     "https://en.wikipedia.org/wiki/Work_(physics)"
    ]
   ]
  },
  {
   "title": "6: System of Particles and Rotational Motion",
   "points": [
    [
     "The centre of mass of a system is the point where its total mass can be considered concentrated for translational motion. It is the mass-weighted average position of all particles. External forces move the centre of mass as if all mass were there, while internal forces cannot change its motion. A thrown wrench spins about its centre of mass while that point follows a parabola.",
     "Centre of mass: mass-weighted average position"
    ],
    [
     "Torque is the turning effect of a force, equal to force times perpendicular distance from the axis, or r F sin theta. A longer spanner loosens a tight nut more easily because it gives more torque for the same force. Torque causes angular acceleration, just as force causes linear acceleration. Its SI unit is newton-metre.",
     "Torque = r F sin theta; longer lever, more torque"
    ],
    [
     "Angular momentum of a particle is r times linear momentum, and for a rotating body it is moment of inertia times angular velocity, L = I omega. If net external torque is zero, total angular momentum stays constant. A skater spins faster by pulling arms in, reducing moment of inertia while angular momentum stays the same. This conservation explains many rotating systems.",
     "L = I omega; no torque, L conserved"
    ],
    [
     "Moment of inertia measures resistance to change in rotational motion and depends on mass and how far it is spread from the axis. A ring has I = M R^2 about its central axis, a disc has (1/2) M R^2, and a solid sphere has (2/5) M R^2 about a diameter. Mass farther from the axis gives larger moment of inertia. The parallel and perpendicular axis theorems help find I about other axes.",
     "Mass farther from axis means larger I"
    ],
    [
     "Rotational kinetic energy is (1/2) I omega^2, similar in form to (1/2) m v^2. In rolling without slipping, a body has both translational kinetic energy of its centre of mass and rotational kinetic energy about it. The condition for rolling without slipping is v = omega R for the centre of mass speed. A solid sphere rolls down an incline faster than a ring because less of its energy goes into rotation.",
     "Rolling KE = translational + rotational; v = omega R"
    ],
    [
     "Equilibrium of a rigid body needs both net force zero and net torque zero. A ladder leaning on a wall stays because forces and torques balance, with friction at the ground preventing slipping. The centre of gravity is where weight can be considered to act, and a body topples when the vertical line through it falls outside the base. A wider base and lower centre of gravity make objects more stable.",
     "Equilibrium: net force and net torque zero"
    ]
   ],
   "quiz": [
    [
     "A skater pulls her arms in while spinning and spins faster because:",
     [
      "Angular momentum is conserved and moment of inertia decreases",
      "Torque increases",
      "Mass decreases",
      "Friction decreases"
     ],
     0,
     "With negligible external torque angular momentum L = I omega stays constant, so smaller I means larger omega. Trick: pull in, spin up."
    ],
    [
     "Moment of inertia of a body depends on:",
     [
      "Mass only",
      "Mass and distribution about the axis",
      "Velocity only",
      "Shape of container"
     ],
     1,
     "Moment of inertia depends on how mass is spread relative to the axis, not just total mass. Trick: far mass resists turning more."
    ]
   ],
   "sections": [
    [
     "Centre of mass",
     "For two particles the centre of mass lies closer to the heavier one, dividing the joining line in inverse ratio of masses. Symmetric bodies have centre of mass at their geometric centre. When a projectile explodes in mid-air, fragments fly apart but their centre of mass continues on the original parabola. Internal explosion forces cannot shift that point."
    ],
    [
     "Torque and turning",
     "Pushing a door near its hinge barely moves it, while pushing at the handle works easily, because torque grows with distance from the axis. Only the component of force perpendicular to the line from the axis produces torque. Torque is a vector along the axis by the right-hand rule. Net torque equals moment of inertia times angular acceleration."
    ],
    [
     "Angular momentum",
     "Angular momentum is the rotational counterpart of linear momentum. Planets keep sweeping equal areas in equal times because angular momentum about the Sun is conserved. Divers tuck to spin faster and stretch out to slow before entering water. Gyroscopes resist changes in direction because of their large angular momentum."
    ],
    [
     "Moment of inertia",
     "Two bodies of equal mass can have very different moments of inertia if one spreads mass far from the axis. That is why a flywheel has a heavy rim, storing rotational energy effectively. The parallel axis theorem adds M d^2 when shifting the axis by distance d. Radius of gyration expresses the spread as a single effective distance."
    ],
    [
     "Rolling motion",
     "A rolling wheel point touching the ground is instantaneously at rest when there is no slipping. Friction at the contact enables rolling and, in ideal rolling, does no work because the contact point does not slide. Down an incline, bodies with smaller moment of inertia factor reach the bottom sooner, independent of mass and radius. Solid sphere beats disc, which beats ring."
    ],
    [
     "Equilibrium and stability",
     "A body in equilibrium has no linear or angular acceleration, so both net force and net torque vanish. Choosing the torque pivot cleverly can eliminate unknown forces from equations. Stability improves with a broad base and low centre of gravity, as in racing cars. If the centre of gravity line falls outside the base, gravity creates a toppling torque."
    ]
   ],
   "remember": "Rotational motion mirrors linear motion with torque, moment of inertia and angular momentum; centre of mass governs translation and angular momentum is conserved without external torque.",
   "doubts": [
    [
     "Can internal forces move the centre of mass of a system?",
     "No, only external forces change the motion of the centre of mass."
    ],
    [
     "Why is a longer spanner better for tight nuts?",
     "It increases perpendicular distance, so the same force produces larger torque."
    ],
    [
     "Why does a ring roll down slower than a solid sphere?",
     "More of its energy goes into rotation because its moment of inertia factor is larger."
    ],
    [
     "What condition gives rolling without slipping?",
     "Centre of mass speed v equals omega R."
    ],
    [
     "When does a body topple over?",
     "When the vertical line through its centre of gravity falls outside its base of support."
    ]
   ],
   "mindmap": {
    "t": "System of Particles and Rotational Motion",
    "k": [
     {
      "t": "Centre of mass",
      "k": [
       {
        "t": "Weighted average"
       },
       {
        "t": "External forces only"
       },
       {
        "t": "Projectile fragments"
       }
      ]
     },
     {
      "t": "Torque",
      "k": [
       {
        "t": "r F sin theta"
       },
       {
        "t": "Lever arm"
       },
       {
        "t": "Angular acceleration"
       }
      ]
     },
     {
      "t": "Angular momentum",
      "k": [
       {
        "t": "L = I omega"
       },
       {
        "t": "Conservation"
       },
       {
        "t": "Skater spin"
       }
      ]
     },
     {
      "t": "Moment of inertia",
      "k": [
       {
        "t": "Ring, disc, sphere"
       },
       {
        "t": "Axis theorems"
       },
       {
        "t": "Mass distribution"
       }
      ]
     },
     {
      "t": "Rolling and equilibrium",
      "k": [
       {
        "t": "v = omega R"
       },
       {
        "t": "Rotational KE"
       },
       {
        "t": "Net torque zero"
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
     "Angular momentum (Wikipedia)",
     "https://en.wikipedia.org/wiki/Angular_momentum"
    ]
   ]
  },
  {
   "title": "7: Gravitation",
   "points": [
    [
     "Newton law of universal gravitation says every mass attracts every other mass with force proportional to the product of masses and inversely proportional to the square of distance between them. The formula is F = G m1 m2 / r^2, where G is about 6.67 x 10^-11 in SI units, approximately. The force acts along the line joining the masses. It explains falling apples and orbiting planets with one law.",
     "F = G m1 m2/r^2; inverse square law"
    ],
    [
     "Acceleration due to gravity g at Earth surface is about 9.8 m/s^2, approximately, and equals G M / R^2 for Earth mass M and radius R. Gravity decreases with height above the surface and also decreases with depth below the surface. It is slightly less at the equator than at the poles because Earth is not a perfect sphere and rotation reduces effective gravity. Weight of an object is m g and changes with location, while mass stays constant.",
     "g about 9.8 m/s^2; weight = mg, mass constant"
    ],
    [
     "Gravitational potential energy of two masses is -G m1 m2 / r, taking zero at infinite separation. The negative sign shows the system is bound and work must be done to separate the masses. Near Earth surface this reduces approximately to m g h for small height changes. Gravitational potential is potential energy per unit mass.",
     "PE = -G m1 m2/r; zero at infinity"
    ],
    [
     "Escape speed is the minimum speed needed to leave a planet gravity forever without further push. For Earth it is about 11.2 km/s, approximately, independent of the mass and direction of the object, ignoring air resistance. A satellite in circular orbit needs orbital speed sqrt(G M / r), and its total energy is negative, showing it is bound. Higher orbits move slower but have greater total energy, that is, less negative.",
     "Earth escape speed about 11.2 km/s"
    ],
    [
     "Kepler laws describe planetary motion around the Sun. Planets move in elliptical orbits with the Sun at one focus, and the line joining planet to Sun sweeps equal areas in equal times. The square of the orbital period is proportional to the cube of the semi-major axis, T^2 proportional to a^3. Newton gravitation explains all three laws, and equal areas follow from conservation of angular momentum.",
     "Kepler: T^2 proportional to a^3"
    ],
    [
     "A satellite in orbit is in continuous free fall towards Earth while moving sideways fast enough to keep missing it. Inside, astronauts feel weightless because they and their spacecraft fall together with the same acceleration. Geostationary satellites orbit above the equator with period equal to Earth rotation period, so they appear fixed in the sky. They are widely used for communication and weather watching.",
     "Orbit is falling around Earth; weightlessness is free fall"
    ]
   ],
   "quiz": [
    [
     "If distance between two masses is doubled, gravitational force becomes:",
     [
      "Double",
      "Half",
      "One-fourth",
      "Four times"
     ],
     2,
     "Force follows inverse square law, so doubling distance divides force by 2 squared, that is four. Trick: square the distance change."
    ],
    [
     "Escape speed from Earth is approximately:",
     [
      "7.9 km/s",
      "11.2 km/s",
      "3 km/s",
      "42 km/s"
     ],
     1,
     "Earth escape speed is about 11.2 km/s, independent of the object mass. Trick: remember 11.2 for Earth escape."
    ]
   ],
   "sections": [
    [
     "Universal gravitation",
     "The same force that pulls an apple down holds the Moon in orbit, weakened by the inverse square of its much larger distance. Cavendish measured G in the laboratory with a torsion balance, allowing Earth mass to be calculated. Gravitational force is always attractive and acts between all masses, though it is noticeable only for huge masses. It is the weakest of the fundamental forces yet shapes the universe at large scale."
    ],
    [
     "Variation of g",
     "Going up a mountain or down a mine both reduce g, though for different reasons. At height, distance from Earth centre increases; at depth, only the mass inside the smaller sphere pulls effectively. Earth bulge at the equator and its rotation make g smallest at the equator. Precise g measurements help locate underground mineral and oil deposits."
    ],
    [
     "Gravitational potential energy",
     "Lifting a mass against gravity stores potential energy, and the exact expression -G M m / r works for any distance. At infinity the energy is taken as zero, so bound objects have negative total energy. Near the surface, changes in this energy equal m g h to good approximation. Potential, energy per unit mass, helps compare different locations."
    ],
    [
     "Escape and orbital speeds",
     "Throw a stone faster and faster and it travels farther before falling back; at escape speed it never returns. Escape speed is root two times the circular orbital speed at the same distance. Satellites need no engine to stay in orbit once placed, apart from small corrections. Launching eastward uses Earth rotation to save fuel."
    ],
    [
     "Kepler laws",
     "Kepler found his laws from careful observations of Mars by Tycho Brahe. Elliptical orbits replaced perfect circles, and equal areas means planets move faster when nearer the Sun. The period law lets us find distances in the solar system from observed periods. Newton later showed gravity produces exactly these motions."
    ],
    [
     "Satellites and weightlessness",
     "An orbiting astronaut is not beyond gravity; gravity there is only slightly weaker than at the surface. Weightlessness occurs because astronaut, spacecraft and contents all fall together, so no support force is felt. Polar satellites pass over different longitudes as Earth rotates beneath them, good for mapping. Geostationary satellites stay over one equatorial point for communication."
    ]
   ],
   "remember": "Universal gravitation with inverse-square force explains g, weight, escape speed, Kepler laws and satellites, which are bodies in continuous free fall around Earth.",
   "doubts": [
    [
     "Does mass of an object change on the Moon?",
     "No, mass stays the same; weight changes because g is smaller on the Moon."
    ],
    [
     "Why is total energy of a satellite negative?",
     "It is bound to Earth and needs positive energy input to escape to infinity where energy is zero."
    ],
    [
     "Why do astronauts float in a space station?",
     "They and the station fall together around Earth, so there is no support force between them."
    ],
    [
     "What makes a satellite geostationary?",
     "It orbits above the equator with period equal to Earth rotation, appearing fixed in the sky."
    ],
    [
     "Why does g decrease with depth?",
     "Only the mass within the radius below the point contributes effectively, and that mass decreases with depth."
    ]
   ],
   "mindmap": {
    "t": "Gravitation",
    "k": [
     {
      "t": "Universal law",
      "k": [
       {
        "t": "F = G m1 m2/r^2"
       },
       {
        "t": "G value approx"
       },
       {
        "t": "Always attractive"
       }
      ]
     },
     {
      "t": "Gravity g",
      "k": [
       {
        "t": "About 9.8 m/s^2"
       },
       {
        "t": "Height and depth"
       },
       {
        "t": "Weight vs mass"
       }
      ]
     },
     {
      "t": "Potential energy",
      "k": [
       {
        "t": "-G m1 m2/r"
       },
       {
        "t": "Zero at infinity"
       },
       {
        "t": "mgh near surface"
       }
      ]
     },
     {
      "t": "Escape and orbit",
      "k": [
       {
        "t": "11.2 km/s approx"
       },
       {
        "t": "Orbital speed"
       },
       {
        "t": "Negative total energy"
       }
      ]
     },
     {
      "t": "Kepler and satellites",
      "k": [
       {
        "t": "Ellipse and equal areas"
       },
       {
        "t": "T^2 proportional a^3"
       },
       {
        "t": "Geostationary orbit"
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
     "Newton's law of universal gravitation (Wikipedia)",
     "https://en.wikipedia.org/wiki/Newton%27s_law_of_universal_gravitation"
    ]
   ]
  },
  {
   "title": "8: Mechanical Properties of Solids",
   "points": [
    [
     "Stress is restoring force per unit area inside a deformed solid, and strain is the fractional change in dimension. Longitudinal stress stretches or compresses, shearing stress slides layers, and hydraulic stress squeezes from all sides. Stress is measured in pascals, like pressure, while strain has no unit because it is a ratio. These ideas describe how materials respond to forces.",
     "Stress = force/area; strain is a pure ratio"
    ],
    [
     "Hooke law says that for small deformations, stress is proportional to strain. The constant of proportionality is an elastic modulus of the material. Beyond the proportional limit the relation curves, and beyond the yield point the material does not return fully to original shape. The breaking point is where the material finally fractures under increasing stress.",
     "Hooke law: stress proportional to strain, small range"
    ],
    [
     "Young modulus Y measures stiffness against stretching, Y equals longitudinal stress divided by longitudinal strain. A steel wire has a much larger Young modulus than a rubber band, so it stretches far less under the same load. Extension of a wire is proportional to load and length, and inversely proportional to cross-sectional area. Bridges and cables are designed using Young modulus and safe stress limits.",
     "Young modulus: stiffness in stretching"
    ],
    [
     "Bulk modulus measures resistance to uniform compression, as when a solid or liquid is squeezed from all sides. Its reciprocal is compressibility, which is much larger for gases than for solids and liquids. Shear modulus measures resistance to change of shape without change of volume. Poisson ratio compares lateral contraction with longitudinal extension when a wire is stretched.",
     "Bulk: volume squeeze; shear: shape change"
    ],
    [
     "Elastic behaviour means a body regains original shape after the deforming force is removed. Plastic behaviour means permanent deformation remains, useful in shaping metals into sheets and wires. Elastomers like rubber can stretch greatly and still recover, though they do not obey Hooke law over the whole range. Materials are chosen for structures by balancing strength, stiffness and ductility.",
     "Elastic recovers; plastic keeps new shape"
    ],
    [
     "Elastic potential energy is stored in a stretched wire, equal to half times stress times strain times volume. This energy is the work done in stretching within the elastic limit. Springs store energy this way and release it to do work. Exceeding the elastic limit wastes energy in permanent deformation and can damage the material.",
     "Stored energy = half stress x strain x volume"
    ]
   ],
   "quiz": [
    [
     "Hooke law is valid:",
     [
      "For all deformations",
      "Only within elastic limit for small deformations",
      "Only for gases",
      "Only at breaking point"
     ],
     1,
     "Stress is proportional to strain only for small deformations within the proportional or elastic limit. Trick: Hooke law has a limit."
    ],
    [
     "Strain is:",
     [
      "Measured in newtons",
      "A dimensionless ratio",
      "Equal to force per area",
      "Measured in pascals"
     ],
     1,
     "Strain is change in dimension divided by original dimension, so units cancel. Trick: strain is a ratio, stress has units."
    ]
   ],
   "sections": [
    [
     "Stress and strain",
     "When a wire is pulled, internal restoring forces develop across every cross-section. Stress measures that internal force per unit area, and strain measures how much the wire has stretched relative to its length. Different materials under the same stress show very different strains. Plotting stress against strain reveals the character of a material."
    ],
    [
     "The stress-strain curve",
     "The curve starts as a straight line where Hooke law holds, then bends at the proportional limit. At the yield point the material begins to stretch more easily and permanent deformation starts. The ultimate tensile strength is the maximum stress, after which the wire necks and breaks. Ductile materials stretch a lot before breaking, brittle ones break with little stretching."
    ],
    [
     "Young modulus in practice",
     "A crane cable must stretch very little, so steel with high Young modulus is used and its cross-section is chosen for safe stress. Extension grows with length, so long cables stretch more than short ones under the same load. Measuring extension under known loads in the laboratory gives Young modulus of a wire. Searle apparatus is the standard school experiment for this."
    ],
    [
     "Other moduli",
     "Bulk modulus matters for objects deep in the ocean, where pressure squeezes from all sides. Shear modulus matters when a block is twisted or its top face is pushed sideways. Liquids and gases have bulk modulus but no shear modulus, because they cannot resist shape change. Poisson ratio describes the thinning of a stretched wire."
    ],
    [
     "Elasticity and plasticity",
     "Springs, bowstrings and diving boards rely on elastic recovery. Forging, rolling and drawing wires rely on plastic deformation beyond the yield point. Rubber bands are elastomers with a large elastic range but a curved stress-strain graph. Engineers keep working stress well below yield for safety."
    ],
    [
     "Energy stored in stretching",
     "Work done stretching a wire slowly is stored as elastic potential energy. The amount is half the product of final force and extension for Hookean behaviour, like a spring. This stored energy can launch a projectile or drive a clock mechanism. If stretched too far, part of the work is lost in permanent deformation."
    ]
   ],
   "remember": "Solids respond to stress with strain; Hooke law and elastic moduli such as Young modulus quantify stiffness within the elastic limit, beyond which plastic deformation and fracture occur.",
   "doubts": [
    [
     "Why does a thick wire stretch less than a thin wire of same material?",
     "Larger cross-sectional area means smaller stress for the same force, so strain and extension are smaller."
    ],
    [
     "What is the difference between stress and pressure?",
     "Both are force per area, but stress is internal restoring force in a deformed body while pressure is external fluid force per area."
    ],
    [
     "Why are crane cables made of steel and not rubber?",
     "Steel has a very large Young modulus and high strength, so it stretches little and supports heavy loads."
    ],
    [
     "What happens beyond the yield point?",
     "The material deforms plastically and does not fully regain its original shape when unloaded."
    ],
    [
     "Do liquids have shear modulus?",
     "No, liquids flow under shear and cannot maintain a fixed shape, though they resist compression."
    ]
   ],
   "mindmap": {
    "t": "Mechanical Properties of Solids",
    "k": [
     {
      "t": "Stress and strain",
      "k": [
       {
        "t": "Force per area"
       },
       {
        "t": "Fractional change"
       },
       {
        "t": "Types of stress"
       }
      ]
     },
     {
      "t": "Hooke law",
      "k": [
       {
        "t": "Proportional region"
       },
       {
        "t": "Yield point"
       },
       {
        "t": "Breaking point"
       }
      ]
     },
     {
      "t": "Young modulus",
      "k": [
       {
        "t": "Stretching stiffness"
       },
       {
        "t": "Wire extension"
       },
       {
        "t": "Steel vs rubber"
       }
      ]
     },
     {
      "t": "Other moduli",
      "k": [
       {
        "t": "Bulk modulus"
       },
       {
        "t": "Shear modulus"
       },
       {
        "t": "Poisson ratio"
       }
      ]
     },
     {
      "t": "Behaviour and energy",
      "k": [
       {
        "t": "Elastic vs plastic"
       },
       {
        "t": "Elastomers"
       },
       {
        "t": "Stored energy"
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
     "Elasticity (physics) (Wikipedia)",
     "https://en.wikipedia.org/wiki/Elasticity_(physics)"
    ]
   ]
  },
  {
   "title": "9: Mechanical Properties of Fluids",
   "points": [
    [
     "Pressure in a fluid is force per unit area, and pressure at a depth h in a liquid of density rho is atmospheric pressure plus rho g h. Pressure increases with depth, which is why dams are thicker at the bottom. At the same horizontal level in a connected liquid, pressure is equal. A barometer measures atmospheric pressure using a liquid column.",
     "Pressure at depth = P0 + rho g h"
    ],
    [
     "Pascal law says pressure applied to an enclosed fluid is transmitted undiminished in all directions. Hydraulic lifts and brakes use this to multiply force: a small force on a small piston creates pressure that gives a large force on a bigger piston. The work done remains the same, because the larger piston moves a smaller distance. Force is multiplied, energy is not created.",
     "Pascal law: hydraulic lift multiplies force, not work"
    ],
    [
     "Archimedes principle says a body immersed in fluid experiences an upward buoyant force equal to the weight of fluid displaced. An object floats when buoyant force balances its weight, which needs its average density to be less than the fluid density. Ships float though made of steel because their hollow shape displaces much water. A hydrometer measures liquid density using floating depth.",
     "Buoyancy = weight of displaced fluid"
    ],
    [
     "For steady flow of an ideal fluid, the equation of continuity says area times speed is constant along a tube, A1 v1 = A2 v2. Where the tube narrows, fluid speeds up, as water does from a partly closed tap. Bernoulli principle says where speed is higher, pressure is lower, for horizontal flow. It explains lift on aircraft wings and the pull between passing trains.",
     "Narrow tube, faster flow, lower pressure"
    ],
    [
     "Viscosity is internal friction in a fluid that resists layers sliding over each other. Honey is more viscous than water, and viscosity of liquids generally decreases on heating. Stokes law gives viscous drag on a small sphere moving slowly through a viscous fluid, proportional to radius and speed. A falling raindrop or parachutist reaches terminal velocity when drag balances weight.",
     "Viscosity is fluid friction; terminal velocity when drag = weight"
    ],
    [
     "Surface tension makes a liquid surface behave like a stretched membrane, due to cohesive forces between molecules. Small drops become spherical, insects can walk on water, and water rises in narrow capillary tubes. Adding detergent reduces surface tension and helps washing. The angle of contact decides whether a liquid wets a solid and whether capillary rise or fall occurs.",
     "Surface tension: liquid surface acts like a membrane"
    ]
   ],
   "quiz": [
    [
     "Pressure at a depth h in a liquid of density rho is increased by:",
     [
      "rho h",
      "rho g h",
      "g h / rho",
      "rho g / h"
     ],
     1,
     "Extra pressure due to liquid column is rho g h, added to surface pressure. Trick: density times g times depth."
    ],
    [
     "A body floats in a liquid when:",
     [
      "Its density is greater than liquid",
      "Buoyant force equals its weight",
      "It displaces no liquid",
      "Pressure is zero"
     ],
     1,
     "Floating equilibrium needs upward buoyant force equal to weight of the body. Trick: float when buoyancy balances weight."
    ]
   ],
   "sections": [
    [
     "Pressure in fluids",
     "Fluid pressure acts perpendicular to any surface it touches. Divers feel pressure grow with depth, and ears must equalise as they descend. Manometers and barometers compare pressures using liquid columns. The SI unit of pressure is the pascal, one newton per square metre."
    ],
    [
     "Pascal law and hydraulics",
     "Squeezing a sealed fluid raises pressure everywhere in it equally. In a hydraulic press the ratio of forces equals the ratio of piston areas. Car brakes transmit pedal force through brake fluid to all wheels nearly instantly. The small piston travels farther, so energy conservation is respected."
    ],
    [
     "Buoyancy and floating",
     "A stone feels lighter in water because buoyancy supports part of its weight. Submarines adjust ballast water to change average density and dive or surface. Icebergs float with most of their volume under water because ice density is close to water density. Archimedes principle applies to gases too, as in hot-air balloons."
    ],
    [
     "Flow and Bernoulli principle",
     "Streamlines show the path of fluid particles in steady flow, and closer streamlines mean faster flow. Bernoulli equation expresses conservation of energy for an ideal fluid along a streamline. Sprayers, carburettors and the swing of a cricket ball use pressure differences from speed differences. Real fluids lose some energy through viscosity, so the ideal result is approximate."
    ],
    [
     "Viscosity and terminal velocity",
     "Layers of fluid moving at different speeds drag on each other through viscosity. A steel ball falling in glycerine soon moves at constant terminal velocity when viscous drag plus buoyancy balance weight. Measuring terminal velocity lets us find viscosity of the liquid. Blood flow and lubrication of machines depend strongly on viscosity."
    ],
    [
     "Surface tension and capillarity",
     "Molecules at a liquid surface are pulled inward by neighbours, so the surface tends to shrink to minimum area. That is why free drops are spherical and a needle can rest on water if placed gently. In a thin glass tube water rises because adhesion to glass and surface tension pull it up. Plants use capillary action along with other mechanisms to raise water."
    ]
   ],
   "remember": "Fluid pressure grows with depth, Pascal law powers hydraulics, buoyancy explains floating, Bernoulli links speed and pressure, and viscosity and surface tension govern real fluid behaviour.",
   "doubts": [
    [
     "Why are dams thicker at the bottom?",
     "Water pressure increases with depth, so the base must withstand greater force."
    ],
    [
     "How does a hydraulic lift multiply force without creating energy?",
     "Pressure is same on both pistons, larger area gives larger force but moves through smaller distance, keeping work equal."
    ],
    [
     "Why does a steel ship float while a steel nail sinks?",
     "The ship hollow shape displaces a large volume of water, so buoyancy can balance its weight."
    ],
    [
     "Why does water speed up when a hose opening is narrowed?",
     "Continuity A v = constant means smaller area needs larger speed for same flow rate."
    ],
    [
     "Why do small raindrops tend to be spherical?",
     "Surface tension minimises surface area, and a sphere has least area for a given volume."
    ]
   ],
   "mindmap": {
    "t": "Mechanical Properties of Fluids",
    "k": [
     {
      "t": "Pressure",
      "k": [
       {
        "t": "P0 + rho g h"
       },
       {
        "t": "Barometer"
       },
       {
        "t": "Increases with depth"
       }
      ]
     },
     {
      "t": "Pascal law",
      "k": [
       {
        "t": "Pressure transmitted"
       },
       {
        "t": "Hydraulic lift"
       },
       {
        "t": "Brakes"
       }
      ]
     },
     {
      "t": "Buoyancy",
      "k": [
       {
        "t": "Archimedes principle"
       },
       {
        "t": "Floating condition"
       },
       {
        "t": "Ships and submarines"
       }
      ]
     },
     {
      "t": "Flow",
      "k": [
       {
        "t": "Continuity A v constant"
       },
       {
        "t": "Bernoulli principle"
       },
       {
        "t": "Lift"
       }
      ]
     },
     {
      "t": "Viscosity and surface",
      "k": [
       {
        "t": "Stokes drag"
       },
       {
        "t": "Terminal velocity"
       },
       {
        "t": "Surface tension and capillarity"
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
     "Bernoulli's principle (Wikipedia)",
     "https://en.wikipedia.org/wiki/Bernoulli%27s_principle"
    ]
   ]
  },
  {
   "title": "10: Thermal Properties of Matter",
   "points": [
    [
     "Temperature measures hotness and decides the direction of heat flow, from hotter to colder body. Celsius, Fahrenheit and Kelvin scales are related, and Kelvin is the SI unit starting at absolute zero. Thermal equilibrium is reached when bodies in contact attain the same temperature and net heat flow stops. A thermometer uses a property that changes steadily with temperature, such as liquid expansion.",
     "Heat flows hot to cold; Kelvin is SI scale"
    ],
    [
     "Most solids, liquids and gases expand on heating, described by coefficients of linear, area and volume expansion. For isotropic solids, area coefficient is about twice and volume coefficient about three times the linear coefficient. Railway tracks and bridges have expansion gaps to prevent buckling. Water is unusual: it contracts on heating from 0 to 4 degrees Celsius, so ice floats and lakes freeze from the top.",
     "Expansion gaps in rails; water densest at 4 degrees C"
    ],
    [
     "Specific heat capacity is heat needed to raise temperature of unit mass by one degree. Water has a high specific heat, so it heats and cools slowly and moderates coastal climate. Calorimetry uses heat lost equals heat gained in an insulated system to measure specific heats. Molar specific heat refers to one mole of substance instead of unit mass.",
     "Water high specific heat; heat lost = heat gained"
    ],
    [
     "Change of state, like melting or boiling, happens at constant temperature while latent heat is absorbed. Latent heat of fusion melts unit mass of solid, and latent heat of vaporisation converts unit mass of liquid to vapour. Steam burns are severe because condensing steam releases large latent heat. During phase change, supplied heat breaks bonds rather than raising temperature.",
     "Phase change at constant temperature; latent heat"
    ],
    [
     "Heat transfers by conduction through a material, convection by moving fluid, and radiation by electromagnetic waves needing no medium. Metals conduct well because free electrons carry energy, while insulators like wool trap air and conduct poorly. Sea breezes arise from convection over land and sea heating unequally. The Sun warms Earth by radiation across empty space.",
     "Conduction, convection, radiation"
    ],
    [
     "Newton law of cooling says rate of cooling is proportional to temperature difference between body and surroundings, for small differences. A hot body cools fast at first and slower as it approaches room temperature. Black, rough surfaces radiate and absorb heat better than shiny surfaces, following Stefan law that radiated power grows with fourth power of absolute temperature. Wien law says hotter bodies radiate peak wavelength shorter, shifting colour from red to white.",
     "Cooling rate proportional to temperature difference"
    ]
   ],
   "quiz": [
    [
     "Water has maximum density at approximately:",
     [
      "0 degrees Celsius",
      "4 degrees Celsius",
      "100 degrees Celsius",
      "-4 degrees Celsius"
     ],
     1,
     "Water contracts on heating from 0 to 4 degrees Celsius, so density is maximum near 4 degrees. Trick: 4 degrees is water special point."
    ],
    [
     "Heat transfer from the Sun to Earth occurs mainly by:",
     [
      "Conduction",
      "Convection",
      "Radiation",
      "All equally"
     ],
     2,
     "Space between Sun and Earth is mostly vacuum, so only radiation can carry the heat. Trick: no medium means radiation."
    ]
   ],
   "sections": [
    [
     "Temperature and thermometers",
     "Our sense of hot and cold is unreliable, so thermometers use measurable changes like mercury expansion or electrical resistance. The zeroth law of thermodynamics says bodies in thermal equilibrium with a third body are in equilibrium with each other, making temperature measurement meaningful. Absolute zero, 0 kelvin, is the lowest possible temperature. Gas thermometers give a standard scale based on pressure change."
    ],
    [
     "Thermal expansion",
     "Heating makes atoms vibrate more and take slightly more space, expanding most materials. Bimetallic strips bend because two metals expand differently, and are used in thermostats. Pendulum clocks run slow in summer if the rod expands and lengthens. Water anomalous expansion protects aquatic life under ice in winter."
    ],
    [
     "Specific heat and calorimetry",
     "Different substances need different heat for the same temperature rise, captured by specific heat capacity. In a calorimeter, hot and cold samples exchange heat until equilibrium, and energy balance gives the unknown specific heat. Water high specific heat makes it a good coolant and climate moderator. Desert sand, with low specific heat, heats and cools quickly."
    ],
    [
     "Latent heat",
     "Ice at 0 degrees Celsius absorbs latent heat of fusion to become water at the same temperature. Boiling similarly absorbs latent heat of vaporisation while temperature stays fixed. Cooling by evaporation occurs because escaping molecules carry away energy. Refrigerators and sweating both exploit phase-change cooling."
    ],
    [
     "Modes of heat transfer",
     "Conduction needs contact and a temperature gradient, fastest in metals. Convection carries heat by bulk movement of liquid or gas, as in boiling water and room heaters. Radiation travels as electromagnetic waves and can cross vacuum. Real situations often involve all three modes together."
    ],
    [
     "Cooling and radiation laws",
     "Newton cooling law is an approximation useful for small temperature differences. Stefan law shows radiated power depends strongly on absolute temperature, on its fourth power. Good absorbers are good emitters, so black surfaces heat quickly in sun and cool quickly at night. Wien displacement law connects peak colour of glowing bodies to their temperature, used to estimate star temperatures."
    ]
   ],
   "remember": "Temperature, expansion, specific and latent heat describe thermal behaviour, while conduction, convection and radiation with cooling and radiation laws describe heat transfer.",
   "doubts": [
    [
     "Why do railway tracks have small gaps?",
     "To allow rails to expand in hot weather without buckling."
    ],
    [
     "Why does temperature stay constant during melting?",
     "Supplied heat is used as latent heat to break bonds, not to increase kinetic energy."
    ],
    [
     "Why is water used as a coolant?",
     "Its high specific heat lets it absorb much heat with small temperature rise."
    ],
    [
     "Why do black clothes feel hotter in sunlight?",
     "Black surfaces absorb radiation better than light or shiny surfaces."
    ],
    [
     "Why does a hot cup cool faster initially?",
     "Temperature difference with surroundings is largest at first, so cooling rate is highest."
    ]
   ],
   "mindmap": {
    "t": "Thermal Properties of Matter",
    "k": [
     {
      "t": "Temperature",
      "k": [
       {
        "t": "Heat flow direction"
       },
       {
        "t": "Kelvin scale"
       },
       {
        "t": "Thermal equilibrium"
       }
      ]
     },
     {
      "t": "Expansion",
      "k": [
       {
        "t": "Linear and volume"
       },
       {
        "t": "Expansion gaps"
       },
       {
        "t": "Water at 4 degrees C"
       }
      ]
     },
     {
      "t": "Heat capacity",
      "k": [
       {
        "t": "Specific heat"
       },
       {
        "t": "Calorimetry"
       },
       {
        "t": "Water coolant"
       }
      ]
     },
     {
      "t": "Latent heat",
      "k": [
       {
        "t": "Fusion"
       },
       {
        "t": "Vaporisation"
       },
       {
        "t": "Constant temperature"
       }
      ]
     },
     {
      "t": "Heat transfer",
      "k": [
       {
        "t": "Conduction and convection"
       },
       {
        "t": "Radiation"
       },
       {
        "t": "Cooling and Stefan law"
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
     "Heat transfer (Wikipedia)",
     "https://en.wikipedia.org/wiki/Heat_transfer"
    ]
   ]
  },
  {
   "title": "11: Thermodynamics",
   "points": [
    [
     "Thermodynamics studies heat, work and internal energy of a system. Internal energy is the total microscopic kinetic and potential energy of its molecules. A system is the part we study, surroundings are everything else, and the boundary separates them. State variables like pressure, volume and temperature describe the condition of the system.",
     "Internal energy: total molecular energy"
    ],
    [
     "The first law of thermodynamics is energy conservation: change in internal energy equals heat supplied minus work done by the system, delta U = Q - W, with sign convention stated clearly. Heat and work are ways energy crosses the boundary, not things stored in a body. Internal energy depends only on state, so its change is path independent. For an ideal gas, internal energy depends only on temperature.",
     "First law: delta U = Q - W (work done by system)"
    ],
    [
     "In an isothermal process temperature stays constant, so for an ideal gas internal energy does not change and heat supplied equals work done. In an adiabatic process no heat enters or leaves, so work done comes from internal energy and temperature falls during expansion. Isobaric process keeps pressure constant, and isochoric process keeps volume constant so no work is done. Work in any process is area under the pressure-volume graph.",
     "Isothermal: T constant; adiabatic: Q = 0; work = area under P-V graph"
    ],
    [
     "A cyclic process returns the system to its starting state, so net change in internal energy over a cycle is zero. Net work done equals net heat absorbed and equals area enclosed by the cycle on a P-V diagram. Heat engines use cycles to convert part of heat from a hot source into work. Refrigerators run cycles in reverse, using work to move heat from cold to hot.",
     "Cycle: delta U = 0; net work = enclosed area"
    ],
    [
     "The second law says heat cannot by itself flow from cold to hot, and no engine can convert all heat into work. Kelvin-Planck and Clausius statements express these limits in different words. A Carnot engine is an ideal reversible engine working between two temperatures, with maximum possible efficiency 1 - T2/T1 using kelvin temperatures. Real engines always have lower efficiency due to friction and irreversibility.",
     "Carnot efficiency = 1 - T cold/T hot, in kelvin"
    ],
    [
     "Refrigerators and heat pumps are judged by coefficient of performance, the desired heat transfer divided by work input. Reversible processes are ideal slow processes that can be reversed without leaving change in system or surroundings. Natural processes are irreversible and increase total entropy of the universe. Thermodynamics sets limits that no clever design can break.",
     "Refrigerator COP = heat removed / work input"
    ]
   ],
   "quiz": [
    [
     "In an adiabatic expansion of a gas:",
     [
      "Heat is supplied",
      "Temperature falls as work is done by gas",
      "Internal energy increases",
      "Volume stays constant"
     ],
     1,
     "With no heat input, work done by the gas comes from internal energy, so temperature falls. Trick: adiabatic means insulated, Q = 0."
    ],
    [
     "Efficiency of a Carnot engine depends on:",
     [
      "Working substance",
      "Temperatures of hot and cold reservoirs",
      "Size of engine",
      "Pressure only"
     ],
     1,
     "Carnot efficiency is 1 - T2/T1, fixed only by reservoir temperatures in kelvin. Trick: Carnot cares only about temperatures."
    ]
   ],
   "sections": [
    [
     "System and surroundings",
     "Choosing the system clearly is the first step in any thermodynamics problem. Open systems exchange matter and energy, closed systems exchange only energy, and isolated systems exchange neither. Equilibrium states have uniform pressure, temperature and composition throughout. Slow, quasi-static changes keep the system near equilibrium at each step."
    ],
    [
     "First law and sign care",
     "Energy cannot be created or destroyed, only converted between heat, work and internal energy. Sign conventions differ between books, so stating whether W is work done by or on the system is essential. Internal energy is a state function, while heat and work depend on path. This is why different routes between same states can involve different heat and work but same delta U."
    ],
    [
     "Thermodynamic processes",
     "Isothermal expansion of a gas in contact with a reservoir converts absorbed heat fully into work. Adiabatic expansion in an insulated cylinder cools the gas, as in rising air forming clouds. Isochoric heating raises pressure without work, and isobaric expansion does work at constant pressure. P-V diagrams visualise each process and its work as area."
    ],
    [
     "Heat engines",
     "A heat engine takes heat from a hot source, converts part to work, and rejects the rest to a cold sink. Steam engines, petrol engines and diesel engines all follow this pattern with different cycles. Efficiency is work output divided by heat taken from the hot source. Rejecting some heat is unavoidable, not a design fault."
    ],
    [
     "Second law and Carnot engine",
     "The second law gives direction to natural processes: heat flows hot to cold and disorder tends to increase. Carnot imagined a perfectly reversible engine and found the highest efficiency any engine between two temperatures can have. Efficiency rises if hot source is hotter or cold sink is colder, in kelvin. No engine can reach 100 percent efficiency unless the sink is at absolute zero."
    ],
    [
     "Refrigerators and reversibility",
     "A refrigerator uses work to pump heat from its cold interior to the warm room, opposite to natural flow. Its coefficient of performance can exceed one because it moves heat rather than converting work fully into heat. Reversible processes are ideal limits approached by very slow, frictionless changes. Real processes are irreversible and always waste some available energy."
    ]
   ],
   "remember": "Thermodynamics applies energy conservation through the first law and sets direction and efficiency limits through the second law, with Carnot engine as the ideal standard.",
   "doubts": [
    [
     "Is heat a property stored in a body?",
     "No, bodies store internal energy; heat is energy in transit due to temperature difference."
    ],
    [
     "Why does gas cool in adiabatic expansion?",
     "It does work using its internal energy since no heat enters, so temperature drops."
    ],
    [
     "Can a heat engine be 100 percent efficient?",
     "No, second law requires some heat rejection to a cold sink; Carnot limit is below 100 percent."
    ],
    [
     "What does area under a P-V graph represent?",
     "Work done by the gas during the process."
    ],
    [
     "Why is COP of a refrigerator often greater than one?",
     "It moves more heat from the cold space than the work supplied, because heat is transferred, not created."
    ]
   ],
   "mindmap": {
    "t": "Thermodynamics",
    "k": [
     {
      "t": "Basics",
      "k": [
       {
        "t": "System and surroundings"
       },
       {
        "t": "Internal energy"
       },
       {
        "t": "State variables"
       }
      ]
     },
     {
      "t": "First law",
      "k": [
       {
        "t": "Delta U = Q - W"
       },
       {
        "t": "Energy conservation"
       },
       {
        "t": "Path independence"
       }
      ]
     },
     {
      "t": "Processes",
      "k": [
       {
        "t": "Isothermal and adiabatic"
       },
       {
        "t": "Isobaric and isochoric"
       },
       {
        "t": "P-V area is work"
       }
      ]
     },
     {
      "t": "Engines",
      "k": [
       {
        "t": "Cycle"
       },
       {
        "t": "Efficiency"
       },
       {
        "t": "Heat rejection"
       }
      ]
     },
     {
      "t": "Second law",
      "k": [
       {
        "t": "Carnot efficiency"
       },
       {
        "t": "Refrigerator COP"
       },
       {
        "t": "Irreversibility"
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
     "Thermodynamics (Wikipedia)",
     "https://en.wikipedia.org/wiki/Thermodynamics"
    ]
   ]
  },
  {
   "title": "12: Kinetic Theory",
   "points": [
    [
     "Kinetic theory explains gas behaviour from motion of its molecules. Molecules move randomly in all directions, collide elastically with each other and container walls, and exert pressure through these collisions. Ideal gas molecules are treated as point masses with no intermolecular forces except during collisions. Real gases approach ideal behaviour at low pressure and high temperature.",
     "Gas pressure comes from molecular collisions"
    ],
    [
     "Ideal gas equation P V = n R T links pressure, volume, amount in moles and absolute temperature. Boyle law, Charles law and Avogadro law are special cases of this equation. R is the universal gas constant, same for all ideal gases. Temperature in gas laws must always be in kelvin.",
     "PV = nRT; temperature in kelvin"
    ],
    [
     "Kinetic theory gives pressure in terms of molecular speeds, and temperature is proportional to average translational kinetic energy of molecules. Average kinetic energy per molecule is (3/2) k T, where k is Boltzmann constant. Root mean square speed increases with temperature and decreases with molecular mass, so lighter gases move faster at same temperature. This explains diffusion and effusion rates qualitatively.",
     "Temperature measures average molecular KE"
    ],
    [
     "Law of equipartition says energy is shared equally among degrees of freedom, each contributing (1/2) k T per molecule in thermal equilibrium. A monatomic gas has three translational degrees of freedom, while diatomic molecules also rotate. This predicts specific heats of gases at constant volume and pressure. Their ratio gamma differs for monatomic and diatomic gases, affecting adiabatic processes.",
     "Each degree of freedom gets half kT"
    ],
    [
     "Mean free path is the average distance a molecule travels between two successive collisions. It decreases when gas is denser or molecules are larger, because collisions happen sooner. At ordinary pressures molecules collide extremely frequently despite moving fast. Diffusion is slow on large scales because molecules zigzag through countless collisions.",
     "Mean free path: average distance between collisions"
    ],
    [
     "Real gases deviate from ideal behaviour at high pressure and low temperature, where molecular size and attractions matter. Van der Waals equation corrects ideal gas equation for these effects, though NCERT treatment focuses mainly on ideal gas ideas. At low density, all gases behave nearly ideally. Kinetic theory connects microscopic motion with macroscopic pressure and temperature.",
     "Real gases ideal at low pressure, high temperature"
    ]
   ],
   "quiz": [
    [
     "Average translational kinetic energy of a gas molecule is proportional to:",
     [
      "Pressure only",
      "Absolute temperature",
      "Volume only",
      "Density only"
     ],
     1,
     "Average kinetic energy per molecule is (3/2) k T, proportional to absolute temperature. Trick: temperature is molecular motion energy."
    ],
    [
     "In the ideal gas equation PV = nRT, T must be measured in:",
     [
      "Celsius",
      "Fahrenheit",
      "Kelvin",
      "Any scale"
     ],
     2,
     "Gas laws use absolute temperature in kelvin, measured from absolute zero. Trick: gas law temperature is always kelvin."
    ]
   ],
   "sections": [
    [
     "Molecular picture of gases",
     "A gas fills its container because molecules move freely and rapidly in random directions. Between collisions they travel in straight lines, changing direction at each impact. The huge number of molecules makes average quantities like pressure steady and predictable. This microscopic model explains macroscopic gas laws."
    ],
    [
     "Ideal gas laws",
     "Boyle law says pressure inversely follows volume at constant temperature, because molecules hit walls more often when crowded. Charles law says volume grows proportionally with kelvin temperature at constant pressure. Avogadro law says equal volumes of gases at same temperature and pressure contain equal numbers of molecules. Combined, they give PV = nRT."
    ],
    [
     "Pressure and temperature from molecules",
     "Each wall collision transfers momentum, and countless collisions per second create steady pressure. Faster molecules hit harder and more often, so pressure rises with temperature at constant volume. Kinetic theory derivation links pressure to density and mean square speed. Temperature thus gains a molecular meaning as average kinetic energy."
    ],
    [
     "Degrees of freedom and specific heats",
     "Monatomic gas atoms move in three directions, giving three degrees of freedom. Diatomic molecules can also rotate about two axes, storing more energy per degree rise. Equipartition predicts molar specific heat at constant volume from counting degrees of freedom. At constant pressure extra heat does expansion work, so Cp exceeds Cv."
    ],
    [
     "Mean free path and diffusion",
     "Molecules move at hundreds of metres per second yet perfume spreads slowly across a room. The reason is constant collisions that randomise direction, making net drift slow. Mean free path shrinks as pressure rises and collisions become more frequent. Vacuum technology increases mean free path by removing molecules."
    ],
    [
     "Ideal versus real gases",
     "Ideal gas assumptions ignore molecular volume and attractions, fine when molecules are far apart. Compressing or cooling a gas brings molecules close and deviations grow, eventually liquefying the gas. Van der Waals corrections account for finite size and attraction in a simple way. Understanding limits of a model is part of using it well."
    ]
   ],
   "remember": "Kinetic theory derives gas laws, pressure and temperature from random molecular motion, with equipartition explaining specific heats and mean free path describing collisions.",
   "doubts": [
    [
     "Why does gas pressure rise when heated at constant volume?",
     "Molecules move faster, hitting walls harder and more often."
    ],
    [
     "Why do lighter gas molecules move faster at same temperature?",
     "Average kinetic energy is same, so smaller mass needs larger speed."
    ],
    [
     "What is mean free path?",
     "Average distance travelled by a molecule between successive collisions."
    ],
    [
     "When does a real gas behave most ideally?",
     "At low pressure and high temperature, where molecules are far apart and attractions negligible."
    ],
    [
     "Why is Cp greater than Cv for gases?",
     "At constant pressure some supplied heat does expansion work in addition to raising internal energy."
    ]
   ],
   "mindmap": {
    "t": "Kinetic Theory",
    "k": [
     {
      "t": "Molecular model",
      "k": [
       {
        "t": "Random motion"
       },
       {
        "t": "Elastic collisions"
       },
       {
        "t": "Pressure origin"
       }
      ]
     },
     {
      "t": "Gas laws",
      "k": [
       {
        "t": "PV = nRT"
       },
       {
        "t": "Boyle and Charles"
       },
       {
        "t": "Avogadro law"
       }
      ]
     },
     {
      "t": "Temperature",
      "k": [
       {
        "t": "Average KE"
       },
       {
        "t": "RMS speed"
       },
       {
        "t": "Light gases faster"
       }
      ]
     },
     {
      "t": "Equipartition",
      "k": [
       {
        "t": "Degrees of freedom"
       },
       {
        "t": "Half kT each"
       },
       {
        "t": "Specific heats"
       }
      ]
     },
     {
      "t": "Collisions and real gases",
      "k": [
       {
        "t": "Mean free path"
       },
       {
        "t": "Diffusion"
       },
       {
        "t": "Ideal conditions"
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
     "Kinetic theory of gases (Wikipedia)",
     "https://en.wikipedia.org/wiki/Kinetic_theory_of_gases"
    ]
   ]
  },
  {
   "title": "13: Oscillations",
   "points": [
    [
     "Oscillatory motion repeats back and forth about a mean position, like a pendulum or vibrating string. Periodic motion repeats after a fixed period, and frequency is number of oscillations per second. Amplitude is maximum displacement from mean position. Simple harmonic motion, SHM, is the simplest oscillation where acceleration is proportional to displacement and directed towards mean position.",
     "SHM: acceleration proportional to displacement, towards mean"
    ],
    [
     "In SHM, displacement varies sinusoidally with time, x = A sin(omega t + phi) or with cosine depending on starting condition. Angular frequency omega equals 2 pi times frequency and 2 pi divided by period. Velocity is maximum at mean position and zero at extremes. Acceleration is zero at mean position and maximum at extremes.",
     "Velocity max at mean; acceleration max at extremes"
    ],
    [
     "A mass m on a spring of constant k performs SHM with period T = 2 pi sqrt(m/k). Heavier mass oscillates slower, stiffer spring oscillates faster. Period does not depend on amplitude for small oscillations within Hooke law range. This is used in clocks, balances and vibration measurements.",
     "Spring period = 2 pi sqrt(m/k)"
    ],
    [
     "A simple pendulum of length l performs approximate SHM for small angles, with period T = 2 pi sqrt(l/g). Period depends on length and gravity, not on mass of bob or small amplitude. Longer pendulum swings slower, and on the Moon with smaller g it swings slower still. Pendulum clocks keep time using this steady period.",
     "Pendulum period = 2 pi sqrt(l/g), small angles"
    ],
    [
     "Energy in SHM continually exchanges between kinetic and potential forms. Total mechanical energy is (1/2) k A^2 for a spring oscillator and stays constant without friction. At mean position energy is fully kinetic, at extremes fully potential. Real oscillators lose energy to friction and damping, so amplitude gradually decreases.",
     "SHM total energy = half k A^2, constant without friction"
    ],
    [
     "Free oscillations occur at natural frequency when a system is displaced and released. Forced oscillations happen when an external periodic force drives the system, and resonance occurs when driving frequency matches natural frequency, giving large amplitude. Resonance explains shattering glass by sound and dangerous bridge vibrations. Damping reduces resonance amplitude and is built into shock absorbers.",
     "Resonance: driving frequency = natural frequency"
    ]
   ],
   "quiz": [
    [
     "Period of a simple pendulum depends on:",
     [
      "Mass of bob",
      "Length and g",
      "Amplitude for small angles",
      "Material of bob"
     ],
     1,
     "For small oscillations T = 2 pi sqrt(l/g), independent of bob mass. Trick: pendulum cares about length and gravity."
    ],
    [
     "In SHM, velocity is maximum at:",
     [
      "Extreme position",
      "Mean position",
      "Half amplitude always",
      "Never"
     ],
     1,
     "At mean position potential energy is minimum and kinetic energy, hence speed, is maximum. Trick: fastest through the centre."
    ]
   ],
   "sections": [
    [
     "Periodic and oscillatory motion",
     "Earth rotation, heartbeat and pendulum swings are periodic, repeating in equal time intervals. Oscillation is periodic motion back and forth about a mean position. Period, frequency and amplitude describe the rhythm and size of oscillation. Phase tells the stage of the cycle at a given instant."
    ],
    [
     "Simple harmonic motion",
     "SHM arises whenever restoring force is proportional to displacement and opposite in direction. The resulting motion is sinusoidal, a projection of uniform circular motion. Velocity and acceleration also vary sinusoidally, shifted in phase from displacement. Reference circle method helps derive all SHM formulas geometrically."
    ],
    [
     "Spring oscillator",
     "Stretching a spring produces restoring force F = -k x, exactly the SHM condition. Combining with Newton second law gives angular frequency sqrt(k/m). Vertical spring oscillations have same period, with gravity only shifting mean position. Car suspensions use springs with damping to smooth rides."
    ],
    [
     "Simple pendulum",
     "For small swings, restoring effect of gravity is nearly proportional to displacement, giving SHM. Period grows with square root of length, so quadrupling length doubles period. Measuring period and length gives value of g in the laboratory. Large amplitude swings depart from SHM and period increases slightly."
    ],
    [
     "Energy in oscillations",
     "A vibrating system stores energy alternately as motion and as potential energy. Total energy depends on amplitude squared, so doubling amplitude quadruples energy. Damping by friction or air resistance drains energy and amplitude decays. Light damping still allows many oscillations, heavy damping stops motion quickly."
    ],
    [
     "Forced oscillation and resonance",
     "Pushing a swing at its natural frequency builds large amplitude with small pushes, which is resonance. Musical instruments, radio tuning and atomic clocks exploit resonance selectivity. Unwanted resonance can damage bridges, buildings and machinery, so engineers add damping or change natural frequency. Soldiers break step on bridges to avoid rhythmic forcing."
    ]
   ],
   "remember": "Oscillations repeat about a mean position; SHM has sinusoidal motion with periods for spring and pendulum, constant total energy without damping, and resonance when driven at natural frequency.",
   "doubts": [
    [
     "Does pendulum period depend on bob mass?",
     "No, for small angles period depends only on length and g."
    ],
    [
     "Where is acceleration maximum in SHM?",
     "At extreme positions, where displacement is maximum."
    ],
    [
     "Why does amplitude decrease in real oscillations?",
     "Damping forces like friction convert mechanical energy to heat."
    ],
    [
     "What is resonance?",
     "Large amplitude response when driving frequency equals natural frequency of the system."
    ],
    [
     "If spring is made stiffer, how does period change?",
     "Period decreases because T = 2 pi sqrt(m/k) and k increases."
    ]
   ],
   "mindmap": {
    "t": "Oscillations",
    "k": [
     {
      "t": "Basics",
      "k": [
       {
        "t": "Period and frequency"
       },
       {
        "t": "Amplitude"
       },
       {
        "t": "Mean position"
       }
      ]
     },
     {
      "t": "SHM",
      "k": [
       {
        "t": "Sinusoidal motion"
       },
       {
        "t": "Velocity and acceleration"
       },
       {
        "t": "Phase"
       }
      ]
     },
     {
      "t": "Spring",
      "k": [
       {
        "t": "T = 2 pi sqrt(m/k)"
       },
       {
        "t": "Stiffness effect"
       },
       {
        "t": "Vertical spring"
       }
      ]
     },
     {
      "t": "Pendulum",
      "k": [
       {
        "t": "T = 2 pi sqrt(l/g)"
       },
       {
        "t": "Small angles"
       },
       {
        "t": "Measuring g"
       }
      ]
     },
     {
      "t": "Energy and resonance",
      "k": [
       {
        "t": "Half k A^2"
       },
       {
        "t": "Damping"
       },
       {
        "t": "Resonance"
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
     "Simple harmonic motion (Wikipedia)",
     "https://en.wikipedia.org/wiki/Simple_harmonic_motion"
    ]
   ]
  },
  {
   "title": "14: Waves",
   "points": [
    [
     "A wave transfers energy and momentum without transferring matter as a whole. In transverse waves particles vibrate perpendicular to wave direction, as on a stretched string. In longitudinal waves particles vibrate parallel to wave direction, as in sound in air with compressions and rarefactions. Mechanical waves need a medium, while electromagnetic waves can travel through vacuum.",
     "Waves carry energy, not matter; transverse vs longitudinal"
    ],
    [
     "Wave speed, frequency and wavelength are related by v = f lambda, where lambda is distance between two consecutive crests or compressions. Frequency is set by the source and usually stays same when wave enters another medium, while speed and wavelength change. Period is time for one complete vibration and equals one divided by frequency. Amplitude relates to energy carried by the wave.",
     "v = f lambda; frequency set by source"
    ],
    [
     "Speed of a transverse wave on a stretched string is sqrt(T/mu), where T is tension and mu is mass per unit length. Tighter string gives faster waves and higher pitch in musical instruments. Speed of sound in a gas depends on temperature and nature of gas, increasing with temperature. Sound cannot travel through vacuum because there are no particles to vibrate.",
     "String wave speed = sqrt(tension / mass per length)"
    ],
    [
     "Principle of superposition says when waves overlap, resultant displacement is sum of individual displacements. Constructive interference occurs when waves meet in phase and reinforce, destructive when out of phase and cancel. Interference explains patterns in sound and light and dead spots in auditoriums. After crossing, waves continue as if unaffected.",
     "Superposition: displacements add; in phase reinforce"
    ],
    [
     "Standing waves form when two identical waves travel opposite directions, as on a string fixed at both ends. Nodes remain permanently at rest and antinodes vibrate with maximum amplitude. A string fixed at both ends vibrates in harmonics with frequencies that are integer multiples of fundamental frequency. Organ pipes and string instruments produce notes through standing waves and resonance.",
     "Standing wave: nodes still, antinodes maximum"
    ],
    [
     "Beats occur when two sounds of slightly different frequencies overlap, producing periodic loudness variation at frequency equal to difference of the two frequencies. Musicians tune instruments by listening for beats to slow and disappear. Doppler effect is apparent change in frequency when source and observer move relative to each other, higher pitch on approach and lower on recession. It is used in speed measurement and astronomy.",
     "Beats frequency = difference; Doppler: approach higher pitch"
    ]
   ],
   "quiz": [
    [
     "Relation between wave speed v, frequency f and wavelength lambda is:",
     [
      "v = f / lambda",
      "v = f lambda",
      "v = lambda / f",
      "v = f + lambda"
     ],
     1,
     "In one period wave advances one wavelength, giving v = f lambda. Trick: speed equals frequency times wavelength."
    ],
    [
     "In a standing wave on a string, nodes are points that:",
     [
      "Vibrate with maximum amplitude",
      "Remain at rest",
      "Move with wave speed",
      "Are always at centre only"
     ],
     1,
     "Nodes are points of zero displacement in a standing wave, while antinodes have maximum amplitude. Trick: node means no movement."
    ]
   ],
   "sections": [
    [
     "Nature of waves",
     "A stone dropped in water sends ripples outward while water particles mostly bob in place. Energy travels with the wave pattern, not with the medium. Transverse and longitudinal describe vibration direction relative to propagation. Sound, water waves and seismic waves are mechanical, light is electromagnetic."
    ],
    [
     "Wave quantities",
     "Wavelength, frequency, period, amplitude and speed describe any periodic wave. Crest and trough mark extremes of transverse waves, compression and rarefaction mark longitudinal extremes. Higher frequency means shorter wavelength at same speed. Wave equation in displacement form describes position and time dependence together."
    ],
    [
     "Speed of waves",
     "String wave speed rises with tension and falls with heavier string, which is why guitar strings differ in thickness and tuning. Sound speed in air is about 340 m/s near room temperature, approximately, and increases on warmer days. Sound travels faster in liquids and solids than in gases generally. Light speed in vacuum is the ultimate speed limit, far faster than sound."
    ],
    [
     "Superposition and interference",
     "When two pulses meet on a string they add point by point, even cancelling momentarily if opposite. Interference of continuous waves creates fixed loud and quiet regions for sound. Noise-cancelling headphones produce destructive interference with incoming sound. Constructive interference makes brighter light and louder sound."
    ],
    [
     "Standing waves and harmonics",
     "Reflecting waves on a bounded string combine into standing patterns with fixed nodes. Only wavelengths fitting the boundary conditions survive strongly, giving discrete harmonics. Fundamental frequency decides pitch, overtones decide tone quality or timbre. Wind instruments use air column standing waves similarly."
    ],
    [
     "Beats and Doppler effect",
     "Two tuning forks of nearly equal frequency produce beats that help compare frequencies precisely. Doppler shift raises pitch of approaching siren and lowers it as it passes and recedes. Radar and medical ultrasound use Doppler shifts to measure speeds. Astronomers use red shift of light to infer galaxies receding."
    ]
   ],
   "remember": "Waves transfer energy without net matter transfer; v = f lambda, superposition gives interference and standing waves, and beats and Doppler effect arise from frequency differences and relative motion.",
   "doubts": [
    [
     "Why can sound not travel through vacuum?",
     "Sound is mechanical and needs particles of a medium to vibrate."
    ],
    [
     "What stays constant when a wave enters another medium?",
     "Frequency, set by source, stays same; speed and wavelength change."
    ],
    [
     "How do musicians use beats in tuning?",
     "They adjust until beat frequency becomes zero, meaning frequencies match."
    ],
    [
     "Why does an approaching ambulance siren sound higher pitched?",
     "Doppler effect compresses wavefronts ahead of moving source, raising observed frequency."
    ],
    [
     "What decides pitch of a string instrument note?",
     "Fundamental frequency of standing wave, set by length, tension and mass per unit length."
    ]
   ],
   "mindmap": {
    "t": "Waves",
    "k": [
     {
      "t": "Types",
      "k": [
       {
        "t": "Transverse"
       },
       {
        "t": "Longitudinal"
       },
       {
        "t": "Energy transfer"
       }
      ]
     },
     {
      "t": "Quantities",
      "k": [
       {
        "t": "v = f lambda"
       },
       {
        "t": "Frequency and period"
       },
       {
        "t": "Amplitude"
       }
      ]
     },
     {
      "t": "Speed",
      "k": [
       {
        "t": "String sqrt(T/mu)"
       },
       {
        "t": "Sound in gas"
       },
       {
        "t": "Medium needed"
       }
      ]
     },
     {
      "t": "Superposition",
      "k": [
       {
        "t": "Constructive"
       },
       {
        "t": "Destructive"
       },
       {
        "t": "Interference"
       }
      ]
     },
     {
      "t": "Standing waves and effects",
      "k": [
       {
        "t": "Nodes and antinodes"
       },
       {
        "t": "Harmonics"
       },
       {
        "t": "Beats and Doppler"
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
     "Wave (Wikipedia)",
     "https://en.wikipedia.org/wiki/Wave"
    ]
   ]
  }
 ]
};
