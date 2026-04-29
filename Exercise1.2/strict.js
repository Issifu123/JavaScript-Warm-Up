

"use strict";

x = 10;
console.log(x);

function test() {
  y = 20;
}
test();
console.log(y);



/* With "use strict" 
    This will throw an eror: x is not defined. 
    It prevents the accidental creation of global variables. 
    You are forced to explicitly declare variables using let, const, or var.
*/ 

/* Why modern developers prefer strict mode:
  1. Security: It prevents "leaking" variables into the global scope, which avoids naming conflicts.
  2. Performance: It allows JavaScript engines to perform better optimizations since the code is more predictable.
*/