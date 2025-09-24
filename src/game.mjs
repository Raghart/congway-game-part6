import { Congway } from "./Congway.mjs";

const args = process.argv.slice(2);

const congwayGame = new Congway(args[0], parseInt(args[1]));
congwayGame.outputLife();