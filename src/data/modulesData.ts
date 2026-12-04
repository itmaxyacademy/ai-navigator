import { CourseModule } from '../types';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';

export const MODULES_DATA: CourseModule[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
];
