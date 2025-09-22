import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("it returns a matrix board with the rleMatrix of the file", () => {
    test("the board method returns a matrix with the block matrix after droping it", () => {
        const congwayGame = new Congway("block");
        congwayGame.dropBlock();
        expect(congwayGame.getBoard).to.deep.equal([
            ["b","b","b","b"],
            ["b","o","o","b"],
            ["b","o","o","b"],
            ["b","b","b","b"],
            ]
        )
    });

    test("the board method returns a matrix with the blinker matrix after droping it", () => {
        const congwayGame = new Congway("blinker");
        congwayGame.dropBlock();
        expect(congwayGame.getBoard).to.deep.equal([
            ["b","b","b","b"],
            ["o","o","o","b"],
            ["b","b","b","b"],
            ["b","b","b","b"],
            ]
        )
    });
});