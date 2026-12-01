export const lesson1GasProperties = {
  id: 'lesson-1-gas-properties',
  title: '1. Gas Properties & Behavior',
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
    }    
  ]
}