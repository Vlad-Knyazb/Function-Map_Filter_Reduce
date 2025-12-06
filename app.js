// --------------------------------- HomeWork ------------------------------------

// ----------------------- Map ---------------------------
function solveMap1() {
    const data = [true, false, true, true, false];
    const result = data.map(item => item ? "Да" : "Нет");
    document.getElementById('result1').innerHTML = JSON.stringify(result, null, 2);
    document.getElementById('result1').style.display = 'block';
}

function solveMap2() {
    const data = [21, 18, 17, 16, 28, 33, 15, 26];
    const result = data.map(age => age >= 18 ? `Welcome (${age})` : 'NO❌');
    document.getElementById('result2').innerHTML = JSON.stringify(result, null, 2);
    document.getElementById('result2').style.display = 'block';
}

function solveMap3() {
    const data = [32, 50, 68, 86];
    const result = data.map(f => Math.round((f - 32) * 5/9));
    document.getElementById('result3').innerHTML = JSON.stringify(result, null, 2);
    document.getElementById('result3').style.display = 'block';
}

function solveMap4() {
    const data = [
        "4111 1111 1111 1111",  
        "4012 8888 8888 1881", 
        "5555 5555 5555 4444",  
        "5105 1051 0510 5100",     
        "6011 0009 9013 9424",  
        "3530 1113 3330 0000", 
        "6200 0000 0000 0005",  
        "6759 6498 2643 8453"
    ];
    
    const result = data.map(card => {
        const parts = card.split(' ');
        return `${parts[0]} **** **** **${parts[3].slice(-2)}`;
    });
    
    document.getElementById('result4').innerHTML = result.join('\n');
    document.getElementById('result4').style.display = 'block';
}

// ----------------------- Filter --------------------------

function solveFilter1() {
    const data = ["john@gmail.com", "sara@yahoo.com", "mike@gmail.com", "anna@outlook.com"];
    const result = data.filter(email => email.includes('@gmail.com'));
    document.getElementById('result5').innerHTML = JSON.stringify(result, null, 2);
    document.getElementById('result5').style.display = 'block';
}

function solveFilter2() {
    const data = ["01KG123FDA", "02KG321FDA", "04KG645HDH", "01KG653TYD", "09KG763GTR"];
    const result = data.filter(num => num.startsWith('01'));
    document.getElementById('result6').innerHTML = JSON.stringify(result, null, 2);
    document.getElementById('result6').style.display = 'block';
}

// ------------------ Reduce -------------------------

function solveReduce1() {
    const data = [9, 10, 7, 9, 8, 7, 9, 10];
    const result = data.reduce((sum, num) => sum + num, 0);
    document.getElementById('result7').innerHTML = `Сумма: ${result}`;
    document.getElementById('result7').style.display = 'block';
}

function solveReduce2() {
    const data = [14, 45, 12, 47, 69, 25, 89, 1];
    const result = data.reduce((max, age) => age > max ? age : max, data[0]);
    document.getElementById('result8').innerHTML = `Самый старший: ${result} лет`;
    document.getElementById('result8').style.display = 'block';
}




































































// ------------------------------ Class Work -----------------------------

// const original = [3, 4, 5, 45, 85, 34, 67, 44];
// // const test = new Array();
// // const test2 = Array.from([]);

// const originalContainer = document.querySelector("#original");
// const updatedContainer = document.querySelector("#updated");


// function renderBall(value) {
//     const div = document.createElement("div");
//     div.className = "array-item";
//     div.textContent = value;
//     return div;
// }

// // callback - функция обратного вызова

// // forEach

// const forEachResult = original.forEach(function(item){
//     const ball = renderBall(item);
//     originalContainer.append(ball);
// });

// // func(3) func(4) func(5) func(45) ...

// // map 

// function renderUpdate(array){
//     const balls = array.map(function(item){
//         return renderBall(item);
//     });
//     updatedContainer.innerHTML = "";
//     updatedContainer.append(...balls);
// }

// function map5(){
//     // const mapped = original.map(function(item) {
//     //     return item + 5;
//     // });
//     const mapped = original.map(item => item + 5);
//     renderUpdate(mapped);
// }

// function mapX2() {
//     const mapped = original.map(item => item * 2);
//     renderUpdate(mapped);
// }

// function filterGt50() {
//     const filtered = original.filter(x => x > 50);
//     renderUpdate(filtered);
// }

// function filterEvens() {
//     const filtered = original.filter(x => x % 2 === 0);
//     renderUpdate(filtered);
// }

// function sliceTop3() {
//     const sliced = original.slice(0, 3);
//     renderUpdate(sliced);
// }

// function sliceLast4() {
//     const sliced = original.slice(-4);
//     renderUpdate(sliced);
// }

// function reverse() {

//     // how to copy array 
//     const copy = [...original];
//     // const copy = Array.from(original);
//     // const copy = original.map(x => x);
//     // const copy = original.filter(x => true);
//     // const copy = new Array(...original);

//     const reversed = copy.reverse();
//     renderUpdate(reversed);
// }

// function sort() {
//     const copy = new Array(...original);
//     const sorted = copy.sort((a, b) => a - b);
//     renderUpdate(sorted);
// }

// // кроссбраузерность - работать одинаково должно

