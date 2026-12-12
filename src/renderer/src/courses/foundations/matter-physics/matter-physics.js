export const lessonMatterPhysics = {
  id: 'lesson-matter-physics',
  title: '1. Physics of Matter',
  steps: [
    // =========================================================================
    // STEP 1: States of Matter
    // =========================================================================
    {
      id: 'states-of-matter',
      title: 'States of Matter',
      type: 'theory',
      labId: 'states-of-matter-lab',
      blocks: [
        {
          type: 'paragraph',
          text:
            'Most matter exists in three primary states: solid, liquid, and gas. The physical properties ' +
            'of each state depend on the balance between intermolecular forces and kinetic theory, ' +
            'which states that all atoms and molecules are in constant motion. These concepts will ' +
            'recur throughout later lessons on matter properties and behavior.'
        },
        {
          type: 'paragraph',
          text:
            'In solids, strong molecular bonds store most internal energy as potential energy. These ' +
            'rigid bonds lock molecules into a fixed shape and volume, limiting their movement to ' +
            'tiny vibrations. Liquids sit in the middle—intermolecular forces are weak enough for ' +
            'molecules to slide past one another and flow, yet strong enough to maintain a fixed volume. ' +
            'Gases have the weakest intermolecular forces of all three states, meaning almost all of ' +
            'their internal energy exists as molecular kinetic energy. Because molecules move freely ' +
            'without attractive bonds holding them together, gases are highly compressible, flow ' +
            'easily, and expand to completely fill any container they occupy.'
        },
        {
          type: 'subheading',
          text: 'Key Points'
        },
        {
          type: 'list',
          items: [
            'Kinetic theory states that all matter is made of atoms and molecules in constant motion.',
            'Solids have a fixed shape and volume due to strong molecular bonds.',
            'Liquids have a fixed volume but take the shape of their container.',
            'Gases have no fixed shape or volume and are highly compressible.'
          ]
        },
        {
          type: 'paragraph',
          text:
            'The following interactive lab allows you to explore the molecular motion of solids, liquids, ' +
            'and gases. It is simply aimed to help in building a mental model of molecular motion and the ' +
            'states of matter discussed in this lesson, but is far from a realistic simulation. The impact ' +
            'of temperature on molecular motion will be explored in more detail in later lessons.'
        },
        {
          type: 'subheading',
          text: 'Application Note'
        },
        {
          type: 'bmet-note',
          text:
            'Because gases are compressible while liquids are virtually incompressible, ventilators ' +
            'must compensate for gas compressing inside patient tubing—whereas liquid ' +
            'pressures in infusion pumps transmit almost instantaneously. On a practical note, this is ' +
            'why infusion devices are always primed with water for occlusion pressure testing; using ' +
            'air forces you to wait while the trapped gas slowly compresses before registering on the ' +
            'pressure meter.'
        }
      ]
    },
    // =========================================================================
    // STEP 2: Changes of State
    // =========================================================================
    {
      id: 'changes-of-state',
      title: 'Changes of State',
      type: 'theory',
      labId: 'changes-of-state-lab',
      blocks: [
        {
          type: 'paragraph',
          text:
            'Following from our discussion of states of matter, the physical state of a substance is ' +
            'determined by the balance between the kinetic energy of its molecules and the potential ' +
            'energy stored in its molecular bonds. Changing between solid, liquid, and gas is something ' +
            'we observe every day—such as freezing liquid water into ice or boiling it into steam. ' +
            'These phase transitions occur when an external energy source adds or removes heat, shifting ' +
            'the balance between molecular kinetic energy and bond potential energy. The primary changes ' +
            'of state are:'
        },
        {
          type: 'list',
          items: [
            'Melting & Freezing (Solid ↔ Liquid): Adding heat to solids can break rigid lattice bonds to form a liquid; removing heat from liquids allows molecules to bond to form a solid.',
            'Boiling, Evaporation & Condensation (Liquid ↔ Gas): Liquids turn into gas either slowly at the surface through evaporation, or rapidly throughout the liquid by boiling if enough heat is added; removing heat changes gas into liquid through condensation.',
            'Sublimation & Deposition (Solid ↔ Gas): Transitioning directly between solid and gas without passing through a liquid phase. This occurs when the molecules in the solid state have enough kinetic energy to break free of their bonds and escape into the gas phase, while remaining below the substance’s melting point. Conversely, deposition occurs when gas molecules lose enough kinetic energy to bond directly into a solid.'
          ]
        },
        {
          type: 'subheading',
          text: 'Biomedical Engineering Examples'
        },
        {
          type: 'list',
          items: [
            'Heated Ventilator Humidifiers (Vaporization): A heater plate transfers thermal energy ' +
              'into a water chamber (typically 37°C–40°C), giving liquid water molecules enough kinetic energy to ' +
              'break their intermolecular bonds and evaporate into vapor. Simultaneously, heat transfers from ' +
              'the warm water to warm the dry incoming gas—which also increases the maximum amount of water ' +
              'vapor that can exist in the inspiratory gas before condensing.',
            'Ventilator Circuit "Rainout" (Condensation): When warm, saturated gas travels through cooler room-temperature tubing, water vapor loses kinetic energy and condenses into liquid water—which can flood unheated flow sensors or trigger false occlusion alarms. ' +
              'This is why heater wires are used in both inspiratory and expiratory circuits to maintain air temperature above the dew point.',
            'Bulk Liquid Oxygen / VIE Tanks (Boiling): Hospitals store large oxygen reserves as a cryogenic liquid at -183°C inside vacuum-insulated vessels. As gas is drawn into the hospital pipeline, liquid oxygen absorbs ambient heat through vaporizer coils and boils into gas.',
            'Dry Ice Shipping (Sublimation): Carbon dioxide is stored as a solid at -78.5°C and sublimates directly into gas at room temperature. This allows pathology labs, pharmacies and blood banks to keep samples cold during transport without potential for water damage. Understanding this completely requires some more advanced concepts discussed in later lessons.'
          ]
        },
         {
          type: 'paragraph',
          text:
            'To discuss changes of state in more detail, we will need to introduce some additional concepts and ' + 
            'properties of matter. These will be covered from the next lesson.'
        },
        {
          type: 'subheading',
          text: 'Application Note: Freezing Gas Cylinders and Connections'
        },
        {
          type: 'bmet-note',
          text:
            'You may have experienced a rapidly emptying N₂O or CO₂ cylinder freezing the tank and gas ' +
            'connections. What is actually happening? Inside these cylinders, the contents are a ' +
            'combination of liquid and gas (the reasons for which will be explored later, as they relate ' +
            'directly to critical temperature). When the valve is closed, the liquid and gas phases sit ' +
            'at equilibrium. The moment gas escapes rapidly, that sudden loss of pressure drops the ' +
            'liquid’s boiling point below its current temperature—causing it to boil violently throughout ' +
            'its entire volume to replace the lost vapor. Because the fastest-moving molecules carry kinetic ' +
            'energy away as they transition into vapor, the temperature, or average kinetic energy, of the remaining liquid, ' +
            'drops dramatically. This temperature drop draws heat out of the cylinder walls, regulator connections, and surrounding air.'
        }
      ]
    },
    // =========================================================================
    // STEP 3: Temperature
    // =========================================================================
    {
      id: 'temperature',
      title: 'Temperature',
      type: 'theory',
      labId: 'temperature-speed-lab',
      blocks: [
        {
          type: 'paragraph',
          text:
            'Clinically, temperature measures a patient’s relative warmth or coolness to aid ' +
            'monitoring and diagnosis. This is one viewpoint, and something we will address in much ' +
            'more detail in other modules. In physics of matter, however, while temperature still represents ' +
            'relative warmth or coolness, it is much more useful to view temperature at the molecular ' +
            'level. From this perspective, temperature represents the average kinetic energy of the molecules ' +
            'within the matter.'
        },
        {
          type: 'subheading',
          text: 'Molecular Speed Distribution'
        },
        {
          type: 'paragraph',
          text:
            'Temperature reflects the average kinetic energy of billions of colliding ' +
            'molecules, which leads to the following observation: individual molecules do not all move at ' +
            'the same speed. Instead, they form an asymmetric, bell-shaped speed distribution curve. The ' +
            'peak marks the most probable speed, while the right-hand tail represents fast-moving outlier ' +
            'molecules. As temperature rises, the peak shifts to higher speeds and the curve widens; as ' +
            'temperature drops, the peak shifts toward zero and the curve narrows. The interactive ' +
            'lab exercise in the right pane allows you to visualize this distribution and explore ' +
            'how temperature affects the molecular speed distribution.'
        },
        {
          type: 'subheading',
          text: 'Application Note'
        },
        {
          type: 'bmet-note',
          text:
            'This speed distribution directly explains the phase behaviors of humidification: ' +
            'even in a 20°C room—well below water’s 100°C boiling point—the high-speed outliers in ' +
            'the right-hand tail carry enough kinetic energy to break surface bonds and evaporate. ' +
            'Warming a ventilator humidifier chamber shifts the entire curve to the right, ' +
            'dramatically increasing the number of molecules fast enough to evaporate into the ' +
            'inspiratory gas.'
        },
        {
          type: 'image',
          src: '/images/module-1/humidifier.jpg',
          alt: '950 ANZ Humidifier',
          caption:
            'Figure 1.2: 950 ANZ Humidifier, which receives dry inspiratory gas on the right. The ' +
            'water chamber warms and humidifies the gas before it reaches the patient through the tubing ' +
            'circuit on the left. This process helps prevent airway drying and maintains mucociliary function.'
        }
      ]
    },
    // =========================================================================
    // STEP 2: WHAT IS PRESSURE?
    // =========================================================================
    {
      id: 'what-is-pressure',
      title: 'Pressure',
      type: 'theory',
      labId: 'kinetic-pressure-lab',
      blocks: [
        {
          type: 'paragraph',
          text:
            'We are all familiar with the concept of pressure, but understanding its underlying mechanisms ' +
            'is beneficial as biomedical engineers. Pressure is a scalar quantity that can be defined ' +
            'mathematically as force per unit area. Every time a molecule of gas bounces off the inner wall ' +
            "of a medical gas cylinder, tubing circuit, sensor housing, or even a patient's airways, it exerts a tiny " +
            'outward push. Pressure is the cumulative force per unit area resulting from these collisions.'
        },
        {
          type: 'formula',
          expression: 'P = F / A',
          caption: 'Pressure equals perpendicular Force (Newtons) divided by surface Area (m²).'
        },
        {
          type: 'subheading',
          text: 'The Kinetic Energy Mental Model'
        },
        {
          type: 'paragraph',
          text:
            'However, an easier way to understand pressure is through the kinetic energy of gas molecules. ' +
            'These molecules are in constant, high-speed random motion, and as discussed in the previous lesson, the average kinetic energy of ' +
            'these molecules is represented by temperature. Pressure, by contrast, is the macroscopic property that ' +
            'quantifies the total kinetic energy per unit volume. From this perspective, we can see that ' +
            'pressure can be changed in three ways:'
        },
        {
          type: 'list',
          items: [
            'Change container volume: Compressing gas into a smaller space increases collision frequency and raises pressure, while expanding the volume spreads collisions out and lowers pressure.',
            'Change the amount of gas: Adding more gas molecules increases molecular crowding and raises pressure, while venting or removing molecules lowers pressure.',
            'Change gas temperature: Heating the gas speeds up molecules so they strike walls harder and more often (raising pressure), while cooling slows them down (lowering pressure).'
          ]
        },
        {
          type: 'subheading',
          text: 'Application Note: Medical Gas Cylinders'
        },
        {
          type: 'bmet-note',
          text:
            'Medical gas cylinders pack gas molecules as tightly as possible to maximize therapy duration ' +
            'and minimize cylinder swaps. Because high molecular density produces pressures far exceeding ' +
            'safe clinical limits, pressure regulators are essential to step cylinder pressure down to ' +
            'usable levels for flowmeters, blenders, and ventilators. These regulators also indicate the ' +
            'level of gas remaining in the cylinder, though the gauge is only accurate near room ' +
            'temperature—a cold cylinder will read artificially low, while a warm cylinder will read ' +
            'artificially high.'
        },
        {
          type: 'image',
          src: '/images/module-1/pressure-regulator.jpg',
          alt: 'Medical gas cylinder with pressure regulator',
          caption:
            'Figure 1.2: Pressure regulator for medical gas cylinder, which steps down high cylinder pressure and indicates remaining gas volume. Regulators are essential for safe and effective delivery of medical gases.'
        }
      ]
    },
    // =========================================================================
    // Changes of State: Advanced Concepts
    // =========================================================================
    {
      id: 'changes-of-state-advanced',
      title: 'Changes of State: Advanced Concepts',
      type: 'theory',
      labId: 'cylinder-phase-lab', // Dedicated interactive O2 vs. N2O cylinder lab
      blocks: [
        {
          type: 'paragraph',
          text:
            'It seems obvious that oxygen and medical air exist as gases at room temperature, but ' +
            'why are they even in the gaseous state. The answer comes down to two physical properties ' +
            'of the substance: boiling point and critical temperature.'
        },
        {
          type: 'subheading',
          text: 'Boiling Point & Critical Temperature'
        },
        {
          type: 'paragraph',
          text:
            'Oxygen boils at -183°C and nitrogen boils at -196°C. A 20°C hospital room is over 200 ' +
            'degrees hotter than their boiling points, meaning their molecules carry far too much ' +
            'kinetic energy for weak intermolecular forces to pull them into a liquid.'
        },
        {
          type: 'paragraph',
          text:
            'Every substance also has a critical temperature—a thermal ceiling above which it cannot be forced ' +
            'into a liquid. Because oxygen (-118°C) and nitrogen (-147°C) have critical temperatures far below ' +
            'ambient room temperature, compressing them inside a cylinder simply packs them into a dense, ' +
            'high-pressure gas.'
        },
        {
          type: 'list',
          items: [
            'Oxygen (O₂): Boiling point -183°C | Critical temp -118°C → Remains a pure compressed gas at 20°C.',
            'Nitrogen (N₂): Boiling point -196°C | Critical temp -147°C → Remains a pure compressed gas at 20°C.',
            'Nitrous Oxide (N₂O): Boiling point -88.5°C | Critical temp 36.4°C → Liquefies under cylinder pressure at 20°C.',
            'Carbon Dioxide (CO₂): Sublimation point -78.5°C | Critical temp 31.1°C → Liquefies under cylinder pressure at 20°C.'
          ]
        },
        {
          type: 'bmet-note',
          text:
            'Because N₂O and CO₂ have critical temperatures above room temperature, high-pressure ' +
            'cylinders hold a pool of liquid topped by saturated vapor. As gas is drawn off, liquid ' +
            'boils to replace it—keeping the pressure gauge flat (~5,135 kPa / 745 psi for N₂O) ' +
            'until all liquid is gone. Technicians must weigh liquefied cylinders rather than ' +
            'relying on pressure gauges to determine remaining contents.'
        }
      ]
    }
  ]
}
