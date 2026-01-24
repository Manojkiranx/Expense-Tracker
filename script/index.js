const addBtn = document.getElementById('addBtn');
const expList = JSON.parse(localStorage.getItem('expenses')) || []; 
renderPage(expList);


//event listener for initializing the operations
addBtn.addEventListener('click', () => {
    if(validateAndPush()) showStatus();
});

//function for validating data
function validateAndPush(){
    const name = document.getElementById('expName').value;
    const amount = Number(document.getElementById('amt').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    if(!name || !amount || !category || !date){
        alert("Fill all the section before proceeding!");
        return;
    }

    expList.push({
        name: name,
        amount: amount,
        category: category,
        date: date
    });
    saveToDB();
    renderPage(expList);
    return true;
}

//function for showing the added or not added status
function showStatus(){
    const status = document.getElementById('status')
    status.classList.remove('hidden');
    setTimeout(() => status.classList.add('hidden'), 3000);
}

function saveToDB(){
    localStorage.setItem('expenses',JSON.stringify(expList));
}

//Adding the content into using DOM 
function renderPage(arr){
    let segments = calcSegments(arr);
    let total = 0;
    let buildList = '';
    for(let i = 0; i < arr.length; i++){
        buildList += `<div class="py-5 px-3 grid grid-cols-6 shadow-2xl my-3 border border-blue-700">
                        <p class="inline-block font-semibold">${i + 1}</p>
                        <p class="inline-block font-semibold text-blue-700">${arr[i].name}</p>
                        <p class="inline-block font-semibold text-red-700">₹${arr[i].amount}</p>
                        <p class="inline-block font-semibold text-green-700">${arr[i].category}</p>
                        <p class="inline-block font-semibold text-blue-700">${arr[i].date}</p>
                        <button 
                            class="p-2 bg-red-700 text-white delBtn"
                            data-index = ${i}
                        >Remove</button>
                    </div>`;
    total += Number(arr[i].amount);
        
    }
    isListEmpty(buildList);
    document.getElementById('lowestExp').innerText = segments[0];
    document.getElementById('highestExp').innerText = segments[1];
    document.getElementById('expContainer').innerHTML = buildList;
    document.getElementById('totExp').innerText = `₹${total}`;

}

//function for checking if the array is empty or not
function isListEmpty(list){
    let empt = document.getElementById('emptyList');
    if(list !== ''){
        empt
            .classList.add('hidden');
    } else {
        empt
            .classList.remove('hidden');
    }
}

//function for removing the elements
document.getElementById('expContainer')
    .addEventListener('click', (event) => {
        let index = Number(event.target.dataset.index);
        if(event.target.classList.contains("delBtn")){
            expList.splice(index, 1);
            saveToDB();
            renderPage(expList);
            console.log('button clicked')
        }
    });

//Generate Graph
function generateStats(){

}

//Calculate highest and lowest expense
function calcSegments(arr){
    let lowest = Infinity;
    let highest = -Infinity;
    for(let i = 0; i < arr.length; i++){
        if(Number(arr[i].amount) > highest){
            highest = Number(arr[i].amount);
        } else if(Number(arr[i].amount) < lowest){
            lowest = Number(arr[i].amount);
        }
    }
    if(lowest === 'Infinity' || highest === '-Infinity'){
        return[0, 0];
    }
    return [lowest, highest];
}
