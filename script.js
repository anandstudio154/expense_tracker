const container = document.getElementById("container");
const desc = document.getElementById("desc");
const itemDesc = document.getElementById("itemDesc");
const amount = document.getElementById("amount");
const total = document.getElementById("total");
const list = document.getElementById("taskList")
const addBtn = document.getElementById("addBtn");
let expenses = [];
function addExpense() {
    expenses.push({
        description : itemDesc.value,
        rate : Number(amount.value)
    });
}
function totalVal() {
    let cost = 0;
    for(const exp of expenses){
        cost += exp.rate;
    }
    return cost;
}
function totalChange() {
    total.textContent = "Total : " + String(totalVal());
}
addBtn.addEventListener("click", function () {
    addExpense();
    totalChange();
    const tr = document.createElement("tr");
    const tdTasks = document.createElement("td");
    const tdAmount = document.createElement("td");
    const tdDelete = document.createElement("td");
    const delBtn = document.createElement("button");
    tdTasks.textContent = itemDesc.value;
    tdAmount.textContent = Number(amount.value);
    delBtn.textContent = "Delete"
    list.appendChild(tr);
    tr.appendChild(tdTasks);
    tr.appendChild(tdAmount);
    tr.appendChild(tdDelete);
    tdDelete.appendChild(delBtn);
    delBtn.addEventListener("click", function () {
        list.removeChild(tr);
        for(const i of expenses){
            if(i.description===tdTasks.textContent && i.rate===Number(tdAmount.textContent)){
                expenses.removeChild(i);
            }
        }
        totalChange();
    })
})