import { Congway } from "./Congway.mjs";

const args = process.argv.slice(2);

const blockName = args[0];
const numIterations = parseInt(args[1]);

const congwayGame = new Congway(blockName, numIterations);
congwayGame.outputLife();