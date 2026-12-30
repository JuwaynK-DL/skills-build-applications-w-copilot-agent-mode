import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { Activity, Team, User } from '../src/models/index.js';
import { createActivity } from '../src/services/octofitService.js';

let mongo: MongoMemoryServer;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
}, 60_000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

beforeEach(async () => {
  await Promise.all([Activity.deleteMany({}), Team.deleteMany({}), User.deleteMany({})]);
});

describe('OctoFit service', () => {
  it('awards exactly one point for each workout minute', async () => {
    const team = await Team.create({ name: 'Octocats', mascot: 'Mona' });
    const user = await User.create({
      name: 'Mona',
      email: 'mona@example.com',
      team: team._id,
      fitnessGoal: 'endurance',
    });

    const activity = await createActivity({
      userId: user._id.toString(),
      teamId: team._id.toString(),
      type: 'run',
      minutes: 37,
    });

    expect(activity.points).toBe(37);
  });
});
