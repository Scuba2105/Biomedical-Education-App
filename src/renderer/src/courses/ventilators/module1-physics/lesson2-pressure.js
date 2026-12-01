/* eslint-disable prettier/prettier */
export const lesson2Pressure = {
  id: 'lesson-2-pressure',
  title: '2. Pressure & Reference Baselines',
  steps: [
    // =========================================================================
    // STEP 1: GAUGE VS. ABSOLUTE PRESSURE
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
    // STEP 2: MEDICAL PRESSURE UNITS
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
