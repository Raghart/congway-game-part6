import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("the ouputLife method outputs in a RLE file the expected information", () => {
    test("it creates an output.rle file with the expected info", () => {
        const congwayGame = new Congway("block", 1);
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 2, y = 2, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("2o$2o!");
    });
});