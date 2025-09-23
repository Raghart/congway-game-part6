import { readFileSync } from "node:fs";
import { join } from "node:path";

export class Congway {
    constructor(filename, iterations = 0) {
        this.filename = filename;
        this.iterations = iterations;
        this.rleMatrix = this.processRLE();
        this.board = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => "b"));
    };

    get getBoard() { return this.board; };

    getRLE() {
        const filePath = join(__dirname,"blocks",`${this.filename}.rle`);
        return readFileSync(filePath, "utf-8");
    };

    processRLE(fileSpecs = this.getRLE()) {
        const fileHeader = fileSpecs.split("\n").find(line => line.startsWith("#N ")).trim();
        switch(fileHeader) {
            case "#N Block": return [["o","o"],["o","o"]];
            case "#N Blinker": return [["o","o","o"]];
            case "#N Glider": return [["b","o","b"],["b","b","o"],["o","o","o"]];
        } 
    };

    dropBlock() {
        const middleRow = Math.floor((this.board[0].length - this.rleMatrix[0].length ) / 2);
        const middleCol = Math.floor((this.board.length - this.rleMatrix.length) / 2);

        for (let row=0; row < this.rleMatrix.length; row++) {
            for(let col=0; col < this.rleMatrix[0].length; col++) {
                if (this.rleMatrix[row][col] === "o") {
                    this.board[middleCol + row][middleRow + col] = this.rleMatrix[row][col]; 
                }
            };
        };
    };

    evolveLife(iterations = this.iterations) {
        
    };

    evolveBoard(matrix = this.rleMatrix) {
        console.log(matrix)
        let neighborNum = 0;
        for (let row = 0; row < matrix.length; row++) {
            for (let col = 0; col < matrix[0].length ;col++) {
                if (matrix[row][col] === "o") {
                    // row above
                    for (let upRow=0; upRow < 3; upRow++) {
                        if (matrix[row - 1]?.[col - 1]) neighborNum++
                    }
                }
            }
        }

        return [
            ["b","b","b"],
            ["b","b","b"],
            ["b","b","b"],
        ];
    };
};