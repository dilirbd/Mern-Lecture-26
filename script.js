let val = 0;
let i = 0;

printtable(++i); // calling before declaring

// let printtable = function (int) {
//     let number = prompt("Enter the number to calculate timestable for: ");
//     let i = int;
//     for (; i < 13; i++) {
//         document.writeln(`${number} x ${i} = ${number * i}<br>`);
//     }
// }; // function expression gives error when called prior

function printtable(int) {
    let number = prompt("Enter the number to calculate timestable for: ");
    let i = int;
    while (number > 0 && i < 13) {
        document.writeln(`${number} x ${i} = ${number * i}<br>`);
        i++;
    }
    const dash = "-";

    // print a dividing line and then reverse
    if (window.confirm("Reverse?")) {
        document.writeln(
            `${dash.repeat(
                (number.toString().length +
                    8 +
                    (number * (i - 1)).toString().length) *
                    1.4
            )}`
        );
        printreverse(number, --i);
    }

    // reversing function
    function printreverse(num, int) {
        let number = num;
        let i = int;
        while (number > 0 && i > 0) {
            document.writeln(`<br>${number} x ${i} = ${number * i}`);
            i--;
        }
    }
    console.log(i);
} // function declaration works when called prior

// printreverse(40, 10); // error because printreverse is block-scoped

// Immediately Invoked Function Expressions - first parenthesis wraps the anonymous arrow function into an expression while 2nd calls it immediately
// Ternary operator
val
    ? (() => {
          console.log("Hmmmm");
      })()
    : (() => {
          console.log("HMMMM");
      })();

if (
    !(function () {
        // return "hehe"; // causes function(){}() to be truthy
        console.log("hehe"); // causes function(){}() to return false since no return statement
    })()
) {
    console.log("heh");
} else {
    console.log("he");
}
