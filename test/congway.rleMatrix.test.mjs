import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("it returns a matrix of the expected file", () => {
    test("it returns a 2x2 matrix when reading a block File", () => {
        const congwayGame = new Congway("block");
        expect(congwayGame.processRLE()).to.deep.equal([["o","o"],["o","o"]])
    });
});