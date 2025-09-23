import { describe, test } from "vitest";
import { Congway } from "../src/Congway.mjs";
import { expect } from "chai";

describe("the board plays according to the Congway Game's rules", () => {
    test("An alive cell with no neighbors dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","b","b",],["b","o","b",],["b","b","b",]];
        
        expect(congwayGame.checkForNeighbors(testMatrix)).to.equal(0);
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });

    test("An alive cell with only one neighbors dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","o","b",],["b","o","b",],["b","b","b",]];
        
        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(1);
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });

    test("An alive cell with only one neighbor in the upper left corner dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["o","b","b",],["b","o","b",],["b","b","b",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(1);
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });

    test("An alive cell with only one neighbor in the upper right corner dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","b","o",],["b","o","b",],["b","b","b",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(1);
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });

    test("An alive cell with only one neighbor in the right dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","b","b",],["b","o","o",],["b","b","b",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(1);
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });

    test("An alive cell with only one neighbor in the left dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","b","b",],["o","o","b",],["b","b","b",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(1);
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });

    test("An alive cell with only one neighbor in the down corner dies, as if by solitude", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","b","b",],["b","o","b",],["b","b","o",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(1);
        expect(congwayGame.evolveBoard(testMatrix)).to.deep.equal([
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ]);
    });

    test("the method checkForNeighbors returns the 4 nearby upper neighbors", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["o","o","o",],["o","o","b",],["b","b","b",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(4);
    });

    test("the method checkForNeighbors returns the 4 nearby down neighbors", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["b","b","b",],["b","o","o",],["o","o","o",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(4);
    });

    test("the method checkForNeighbors returns the 8 nearby neighbors", () => {
        const congwayGame = new Congway("block");
        const testMatrix = [["o","o","o",],["o","o","o",],["o","o","o",]];

        expect(congwayGame.checkForNeighbors(testMatrix,1,1)).to.equal(8);
    });

    test("evolving the block results in the same matrix", () => {
        const congwayGame = new Congway("block");
        congwayGame.dropBlock();
        
        expect(congwayGame.evolveBoard()).to.deep.equal(
            [
                ["b","b","b","b"],
                ["b","o","o","b"],
                ["b","o","o","b"],
                ["b","b","b","b"],
            ]
        )
    });

    test("evolving the blinker returns the expected matrix", () => {
        const congwayGame = new Congway("blinker");
        congwayGame.dropBlock();
        
        expect(congwayGame.evolveBoard()).to.deep.equal(
            [
                ["b","o","b","b"],
                ["b","o","b","b"],
                ["b","o","b","b"],
                ["b","b","b","b"],
            ]
        )
    });

    test("evolving the glider returns the expected matrix", () => {
        const congwayGame = new Congway("glider");
        congwayGame.dropBlock();
        
        expect(congwayGame.evolveBoard()).to.deep.equal(
            [
                ["b","b","b","b"],
                ["o","b","o","b"],
                ["b","o","o","b"],
                ["b","o","b","b"],
            ]
        )
    });
});