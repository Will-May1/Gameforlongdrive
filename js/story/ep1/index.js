import { compile } from '../compile.js';
import road from './1-road.js';
import toll from './2-toll.js';
import orchard from './3-orchard.js';
import inn from './4-inn.js';
import between from './5-between.js';
export const scenes = compile([road, toll, orchard, inn, between].join('\n'), 'episode 1');
