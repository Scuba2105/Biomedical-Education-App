/* eslint-disable prettier/prettier */
export const lesson1Pressure = {
  id: 'lesson-1-pressure',
  title: '1. Pressure & Reference Baselines',
  steps: [
    // =========================================================================
    // STEP 1: WHAT IS PRESSURE?
    // =========================================================================
    {
      id: 'what-is-pressure',
      title: 'What is Pressure?',
      type: 'theory',
      labId: 'kinetic-pressure-sim', // Future interactive gas particle sandbox
      blocks: [
        {
          type: 'paragraph',
          text: 'We are all familiar with the concept of pressure, but understanding its underlying mechanisms ' +
                'is beneficial as biomedical engineers. Pressure is a scalar quantity that can be defined ' +
                'mathematically as force per unit area. Every time a molecule of gas bounces off the inner wall ' +
                "of a cylinder, tubing circuit, sensor housing, or even a patient's airways, it exerts a tiny " +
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
                'These molecules are in constant, high-speed random motion, and the average kinetic energy of ' +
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
        },
      ]
    },

    // =========================================================================
    // STEP 2: GAUGE VS. ABSOLUTE PRESSURE
    // =========================================================================
    {
      id: 'gauge-vs-abs',
      title: 'Gauge vs. Absolute Pressure',
      type: 'theory',
      labId: 'reference-pressure-sim', // Future interactive altitude / zeroing sandbox
      blocks: [
        {
          type: 'paragraph',
          text: 'Because Earth is surrounded by an atmosphere, air molecules are constantly bombarding every surface at sea level with a baseline pressure of roughly 101.3 kPa (14.7 psi or 1,034 cmH2O)—even when a ventilator is powered off.'
        },
        {
          type: 'subheading',
          text: 'Choosing a Zero Reference Point'
        },
        {
          type: 'list',
          items: [
            'Absolute Pressure (P_abs): Measures total molecular collisions starting from a complete vacuum (0 molecules = 0 kPa).',
            'Gauge Pressure (P_gauge): Uses local ambient room air as its zero point. A reading of 20 cmH2O means circuit gas is pushing 20 cmH2O harder than the surrounding room air.',
            'Differential Pressure (ΔP): Measures the pressure drop between two active circuit points (used inside flow sensors).'
          ]
        },
        {
          type: 'formula',
          expression: 'P_abs = P_gauge + P_atm',
          caption:
            'Absolute pressure equals gauge pressure plus local barometric (atmospheric) pressure.'
        },
        {
          type: 'image',
          src: '/images/gauge-vs-absolute-scale.png',
          alt: 'Comparison scale showing absolute vacuum zero versus atmospheric gauge zero',
          caption:
            'Figure 1.2: Gauge sensors ignore atmospheric pressure (~1034 cmH2O) so resting circuit pressure reads 0 cmH2O.'
        },
        {
          type: 'bmet-note',
          text: 'Ventilators contain both sensor types: gauge/differential transducers measure patient airway pressure (referencing room air via an internal vent port), while an onboard barometric (absolute) sensor compensates flow and volume calculations for hospital altitude.'
        }
      ]
    },

    // =========================================================================
    // STEP 3: MEDICAL PRESSURE UNITS
    // =========================================================================
    {
      id: 'pressure-units',
      title: 'Medical Pressure Units',
      type: 'interactive-lab',
      labId: 'pressure-converter', // Interactive unit sandbox on the right pane
      blocks: [
        {
          type: 'paragraph',
          text: 'Biomedical technicians constantly translate between clinical airway units and industrial pneumatic units. A single ventilator system uses high-pressure gas supply standards at the wall inlet and low-pressure physiological units at the patient wye.'
        },
        {
          type: 'subheading',
          text: 'Where Each Unit Is Used'
        },
        {
          type: 'list',
          items: [
            'kPa & PSI (Wall Outlets & Cylinders): High-pressure hospital pipeline supplies operate at ~345–400 kPa (50–58 psi), while full E-cylinders store gas up to ~13,790 kPa (2,000 psi).',
            'cmH2O (Ventilator Circuits): Low-pressure airway readings (PEEP, Peak Inspiratory Pressure) use centimeters of water because water is 13.6 times less dense than mercury, giving high resolution at low pressures.',
            'mmHg (Blood Gases & Barometrics): Used for arterial blood gas partial pressures (PaO2, PaCO2) and barometric altitude readings.'
          ]
        },
        {
          type: 'formula',
          expression: '1 atm = 101.3 kPa = 14.7 psi = 760 mmHg = 1,034 cmH2O',
          caption: 'Key sea-level standard atmospheric equivalents for BMET bench conversions.'
        },
        {
          type: 'bmet-note',
          text: 'Quick bench rule of thumb: 1 mmHg ≈ 1.36 cmH2O, and 1 psi ≈ 6.89 kPa (or ~70 cmH2O). Always verify which unit your gas flow analyzer (e.g., Fluke VT650/VT900) is set to before running preventive maintenance checks.'
        }
      ]
    }
  ]
}
