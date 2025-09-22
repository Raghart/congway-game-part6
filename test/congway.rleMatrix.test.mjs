import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("it returns a matrix of the expected file", () => {
    test("it returns a 2x2 matrix when reading a block File", () => {
        const congwayGame = new Congway("block");
        expect(congwayGame.processRLE()).to.deep.equal([["o","o"],["o","o"]])
    });

    test("it returns a 3x1 matrix when reading a blinker File", () => {
        const congwayGame = new Congway("blinker");
        expect(congwayGame.processRLE()).to.deep.equal([["o","o","o"]]);
    });

    test("it returns a 3x3 matrix when reading a glider file", () => {
        const congwayGame = new Congway("glider");
        expect(congwayGame.processRLE()).to.deep.equal([["b","o","b"],["b","b","o"],["o","o","o"]]);
    });
});