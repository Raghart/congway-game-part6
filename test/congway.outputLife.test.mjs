import { afterEach, describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { unlinkSync } from "node:fs";
import { expect } from "chai";
import { join } from "node:path";

describe("the ouputLife method outputs in a RLE file the expected information", () => {
    afterEach(() => {
        const outputPath = join(__dirname, "..", "src", "blocks", "output.rle");
        unlinkSync(outputPath);
    });

    test("it creates an output.rle for a block file with the expected info", () => {
        const congwayGame = new Congway("block", 1);
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 2, y = 2, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("2o$2o!");
    });

    test("it creates an output.rle file for a blinker with the expected info after 2 iterations", () => {
        const congwayGame = new Congway("blinker", 2);
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 3, y = 1, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("3o!");
    });

    test("it creates an output.rle file for a blinker with the expected info after 1 iteration", () => {
        const congwayGame = new Congway("blinker", 1);
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 1, y = 3, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("o$o$o!");
    });

    test("it creates an output.rle file with the regular specs for a glider if no iteration", () => {
        const congwayGame = new Congway("glider");
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 3, y = 3, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("bob$2bo$3o!");
    });

    test("it creates an output.rle file with the regular specs for a glider with 1 iteration", () => {
        const congwayGame = new Congway("glider", 1);
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 3, y = 3, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("obo$b2o$bob!");
    });

    test("it creates an output.rle file with the regular specs for a glider with 2 iterations", () => {
        const congwayGame = new Congway("glider", 2);
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 3, y = 3, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("2bo$obo$b2o!");
    });

    test("it creates an output.rle file with the regular specs for a glider with 3 iterations", () => {
        const congwayGame = new Congway("glider", 3);
        congwayGame.outputLife();

        expect(congwayGame.getRLE("output")).to.include("#N Output");
        expect(congwayGame.getRLE("output")).to.include("x = 3, y = 3, rule = B3/S23");
        expect(congwayGame.getRLE("output")).to.include("o2b$b2o$2ob!");
    });
});