import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("evolveLife transform the board X number of times", () => {
    test("it returns the same board when evolves a block X times", () => {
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

    test("it returns the expected board when evolves a blinker 3 times", () => {
        const congwayGame = new Congway("blinker", 3);
        congwayGame.dropBlock();

        expect(congwayGame.evolveLife()).to.deep.equal(
            [
                ["b","o","b","b"],
                ["b","o","b","b"],
                ["b","o","b","b"],
                ["b","b","b","b"],
            ]
        );
    });

    test("it returns the expected board when evolves a blinker 4 times", () => {
        const congwayGame = new Congway("blinker", 4);
        congwayGame.dropBlock();

        expect(congwayGame.evolveLife()).to.deep.equal(
            [
                ["b","b","b","b"],
                ["o","o","o","b"],
                ["b","b","b","b"],
                ["b","b","b","b"],
            ]
        );
    });

    test("it returns the expected board when evolves a glider 2 times", () => {
        const congwayGame = new Congway("glider", 2);
        congwayGame.dropBlock();

        expect(congwayGame.evolveLife()).to.deep.equal(
            [
                ["b","b","b","b"],
                ["b","b","o","b"],
                ["o","b","o","b"],
                ["b","o","o","b"],
            ]
        );
    });
});