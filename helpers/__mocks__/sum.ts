//Stub: 
// const sum = (data: number []): number => 999;
//Fake:
// const sum = (data: number []): number => {
//     return data[0] + data[1];
// };

//Mock:
type ResultMap = { [key: string]: number };

const results: ResultMap = {
    "0 + 0": 0,
    "0 + 1": 1,
    "1 + 0": 1,
    "1 + 1": 2,
    "2 + 1": 3
}

const sum = (data: number []): number => {
    return results[data.join(" + ")];
};

export {sum};