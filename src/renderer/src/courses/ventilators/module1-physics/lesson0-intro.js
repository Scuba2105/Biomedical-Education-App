export const lesson0Intro = {
  id: 'lesson-0-intro',
  title: 'Introduction to Module 1',
  steps: [
    {
      id: 'mod-1-welcome',
      title: 'Module Overview',
      type: 'overview',
      blocks: [
        {
          type: 'paragraph',
          text:
            'Before diving into ventilator modes, patient waveforms, or internal pneumatic schematics, ' +
            'Module 1 focuses on how medical gases behave physically. ' +
            'Modern ventilators are precision gas-handling and measurement machines and much of their ' +
            'operation, from clinical application, sensor readings and calibration relies on these fundamental physics.'
        },
        {
          type: 'subheading',
          text: 'What You Will Learn in Module 1'
        },
        {
          type: 'list',
          items: [
            'Properties of Medical Gases: How temperature, pressure, density, and viscosity define gas behavior inside cylinders, circuits, and sensors.',
            'Thermodynamics & Gas Laws: How gases expand, compress, and mix when pressure, volume, or temperature change.',
            'Humidity & Gas States: Why moisture and temperature shifts require ATPD-to-BTPS corrections during testing and clinical delivery.',
            'Fluid Dynamics of Flow: How gas moves through tubes and restrictions, and how flow sensors measure that movement accurately.'
          ]
        },
        {
          type: 'subheading',
          text: 'How Each Lesson Works'
        },
        {
          type: 'paragraph',
          text:
            'Each topic will aim to pair concise theory and application notes on the left pane with an ' +
            'interactive lab or exercise on the right pane—allowing you to test how changing physical ' +
            'variables affects real ventilator measurements.'
        },
        {
          type: 'bmet-note',
          text:
            'No prior knowledge is required for this module. As with any of these learning modules, ' +
            'if you feel any topic is too basic or you already understand it, you can freely navigate through the material as you see fit. Once you ' +
            'gain an understanding of these physical principles, you will see in the remaining modules ' +
            'how they apply to clinical lung mechanics and ventilator architecture.'
        }
      ]
    }
  ]
}
