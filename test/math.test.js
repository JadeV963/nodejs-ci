const{ add } = require("../src/math")
const{ divide } = require("../src/math")

test('test add function', () => {
    expect(
        add(1, 2)).toBe(3)
    
})

test('Test divide function', () =>{
    expect(
        divide(4, 2)).toBe(2)
})