import { lesson0Intro } from './lesson0-intro'
import { lessonMatterPhysics } from '../../foundations/matter-physics/matter-physics'
import { lesson2Pressure } from './lesson2-pressure'
import { lesson3GasLaws } from './lesson3-gas-laws'
import { lesson4Humidity } from './lesson4-humidity'
import { lesson5FluidDynamics } from './lesson5-fluid-dynamics'

export const module1Physics = {
  id: 'mod-1-physics',
  title: 'Module 1: Medical Gases - Properties & Physics',
  lessons: [
    lesson0Intro,
    lessonMatterPhysics,
    lesson2Pressure,
    lesson3GasLaws,
    lesson4Humidity,
    lesson5FluidDynamics
  ]
}
