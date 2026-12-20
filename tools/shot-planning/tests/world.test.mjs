import { World, press } from '../sim/world.mjs';

export const cases = [{
  id: 'SIM-base-name',
  title: 'Scripts see the current pipeline name and the simulation label',
  async run(t) {
    const run = await press(new World(), 'output.set("name", base.name)', {});
    t.check('script ran', run.ok, run.error?.message);
    t.check('simulated base name', run.output.name === 'pipeline demo (simulated)', run.output.name);
  },
}];
