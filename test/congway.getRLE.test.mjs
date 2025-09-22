import { describe, test } from "vitest";
import { CongwayGame } from "../src/Congway.mjs";
import { expect } from "chai";

describe("it returns a string the content of the RLE", () => {
    test("it reads and returns the content of the block.rle", () => {
        const congway = new CongwayGame("block");
        const strRLE = congway.getRLE();
        expect(strRLE).to.include("#N Block");
        expect(strRLE).to.include("x = 2, y = 2");
        expect(strRLE).to.include("2o$2o!");
    });

    test("it reads and returns the content of the blinker.rle", () => {
        const congway = new CongwayGame("blinker");
        const strRLE = congway.getRLE();
        expect(strRLE).to.include("#N Blinker");
        expect(strRLE).to.include("x = 3, y = 1");
        expect(strRLE).to.include("3o!");
    });
});