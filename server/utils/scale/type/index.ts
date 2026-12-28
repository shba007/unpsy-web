import MACI from './MACI'
import MCMI3 from './MCMI3'
import MMPIRF from './MMPI-RF'
import TCI from './TCI'
import MPQ from './MPQ'
import EPQ from './EPQ'
import EPQR from './EPQ-R'
import JTCI from './JTCI'
import JEPQ from './JEPQ'
import SCL90R, { CompositeFunction as SCL90RCompositeFunction } from './SCL-90R'
import DSMDC from './DSMD-C'
import DSMDA from './DSMD-A'

const Scales = {
  'MCMI-3': MCMI3,
  MACI,
  'MMPI-RF': MMPIRF,
  TCI,
  MPQ,
  EPQ,
  'EPQ-R': EPQR,
  JTCI,
  JEPQ,
  'SCL-90R': SCL90R,
  'DSMD-C': DSMDC,
  'DSMD-A': DSMDA,
} as const
const CompositeFunctions = {
  'SCL-90R': SCL90RCompositeFunction,
} as const

export { Scales, CompositeFunctions }