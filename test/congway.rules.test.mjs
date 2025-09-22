import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("it modifies the block inserted in the board according to the Congway Game's rules", () => {
    test("Each cell with one or no neighbors dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","b","b",],["b","o","b",],["b","b","b",]];
        
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });
});