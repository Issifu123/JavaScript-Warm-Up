
x = 10;
console.log(x);

function test() {
  y = 20;
}
test();
console.log(y);

/* Without "use strict" 
    the code runs succesfully and the results for A and B are shown succcesfully
    Since x and y aren't declared with let, const, or var, 
    javascript automatically creates them as properties of the global object.
*/ 