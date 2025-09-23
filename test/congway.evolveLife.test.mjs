import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("evolveLife transform the board X number of times", () => {
    test("it returns the same board when when evolves a block X times", () => {
        const congwayGame = new Congway("block", 5);
        congwayGame.dropBlock();

        expect(congwayGame.evolveLife()).to.deep.equal(
            [
                ["b","b","b","b"],
                ["b","o","o","b"],
                ["b","o","o","b"],
                ["b","b","b","b"],
            ]
        );
    });
});