import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import path from "node:path";
import { fileURLToPath } from "node:url";

export class Congway {
    constructor(filename, iterations = 0) {
        this.filename = filename;
        this.iterations = iterations;
        this.rleMatrix = this.processRLE();
        this.board = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => "b"));
    };

    get getBoard() { return this.board; };

    getRLE(filename = this.filename) {
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const filePath = join(__dirname,"blocks",`${filename}.rle`);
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
        for (let i=0; i < iterations; i++) {
            this.board = this.evolveBoard();
        };

        return this.board;
    };

    checkForNeighbors(matrix, rowIdx, colIdx) {
        let numNeighbor = 0;
        for(let col=0; col < 3; col++) {
            if (matrix[rowIdx - 1]?.[colIdx + col - 1] === "o") numNeighbor++
        };

        if (matrix[rowIdx]?.[colIdx + 1] === "o") numNeighbor++;

        if (matrix[rowIdx]?.[colIdx - 1] === "o") numNeighbor++;

        for (let col=0; col < 3; col++) {
            if(matrix[rowIdx + 1]?.[colIdx - 1 + col] === "o") numNeighbor++;
        };

        return numNeighbor;
    }

    get boundingBoard() {
        const rowsAlive = [];
        const colsAlive = [];

        this.board.forEach((row, rowIdx) => {
            row.forEach((colData, colIdx) => {
                if (colData === "o") {
                    rowsAlive.push(rowIdx);
                    colsAlive.push(colIdx);
                }
            });
        });

        const maxRow = Math.max(...rowsAlive);
        const maxCol = Math.max(...colsAlive);
        const minRow = Math.min(...rowsAlive); 
        const minCol = Math.min(...colsAlive);

        return { maxRow, maxCol, minRow, minCol };
    }

    get newBounding() {
        const { maxRow, minRow, maxCol, minCol } = this.boundingBoard;
        const newBoard = [];

        for(let row = minRow; row <= maxRow; row++) {
            const newRow = [];
            for(let col = minCol; col <= maxCol; col++) {
                newRow.push(this.board[row][col]);
            }
            newBoard.push(newRow);
        };
        
        return newBoard;
    }

    get boardEcuation() {
        const ecuation = [];
        const newBoard = this.newBounding;

        const ecuationParts = newBoard.map(row => row.reduce((acc, value) => {
            if (!acc.length || acc[acc.length - 1]?.name !== value) {
                acc.push({ name: value, count: 1 })
            } else {
                acc[acc.length - 1].count++
            };
            
            return acc;
        },[]));
        
        ecuationParts.forEach(row => {
            const ecuationRow = [];
            row.forEach(data => {
                if (data.count === 1) ecuationRow.push(`${data.name}`);
                if (data.count >= 2) ecuationRow.push(`${data.count}${data.name}`);  
            });
            ecuation.push(ecuationRow.join(""));
        });
        
        return ecuation.join("$") + "!";
    }

    outputLife() {
        this.dropBlock();
        this.evolveLife();
        
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const outputPath = join(__dirname, "blocks", "output.rle");
        
        const outputHeader = "#N Output";
        const blockRules = `x = ${this.newBounding[0].length}, y = ${this.newBounding.length}, rule = B3/S23`;
        const blockEcuation = this.boardEcuation;
        const outputSpecs = `${outputHeader}\n${blockRules}\n${blockEcuation}`;
        writeFileSync(outputPath, outputSpecs);
    }

    evolveBoard(matrix = this.board) {
        this.board = matrix.map((rowList, rowIdx) => {
            return rowList.map((colData, colIdx) => {
                const numNeighbor = this.checkForNeighbors(matrix, rowIdx, colIdx);
                
                if (colData === "b" && numNeighbor === 3) return "o";
                if (numNeighbor <= 1) return "b";
                if (numNeighbor >= 4) return "b";
                if (numNeighbor === 2 || numNeighbor === 3) return matrix[rowIdx][colIdx];
                return "b";
            });
        });

        return this.board;
    };
};