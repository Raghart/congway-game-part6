import { describe, test } from "vitest";
import { CongwayGame } from "../src/Congway.mjs";
import { expect } from "chai";

describe("it returns a string the content of the RLE", () => {
    test("it reads and returns the content of the block", () => {
        const congway = new CongwayGame("block");
        const strRLE = congway.getRLE();
        expect(strRLE).to.equal("2o$2o!");
        //expect(strRLE).to.include("# Block");
        //expect(strRLE).to.include("x = 2, y = 2");
        //expect(strRLE).to.include("2o$2o!");
    });
});