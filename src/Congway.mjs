export class CongwayGame {
    constructor(filename) {
        this.filename = filename;
    };

    getRLE() {
        const filePath = `./src/blocks/${this.filename}.rle`;
        return "2o$2o!"
    }
}