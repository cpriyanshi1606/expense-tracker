let title = document.getElementById("title");
let amount = document.getElementById("amount");
let type = document.getElementById("type");
let category = document.getElementById("category");
let date = document.getElementById("date");
let list = document.getElementById("list");
let filter = document.getElementById("filter");

let data = JSON.parse(localStorage.getItem("expenseData")) || [];
let editIndex = -1;

function save(){
  localStorage.setItem("expenseData", JSON.stringify(data));
}


document.getElementById("addBtn").addEventListener("click", ()=>{
  if(title.value=="" || amount.value=="") return alert("Title aur Amount bharo");

  if(editIndex==-1){
    data.push({
      title: title.value,
      amount: Number(amount.value),
      type: type.value,
      category: category.value,
      date: date.value || new Date().toISOString().split('T')[0]
    });
  } else {
    data[editIndex].title = title.value;
    data[editIndex].amount = Number(amount.value);
    data[editIndex].type = type.value;
    data[editIndex].category = category.value;
    data[editIndex].date = date.value;
    editIndex = -1;
    document.getElementById("addBtn").innerText = "Add";
  }

  title.value=""; amount.value=""; date.value="";
  save(); show();
});

function show(){
  list.innerHTML="";
  let f = filter.value;
  let totalIncome = 0;
  let totalExpense = 0;

  data.forEach((item, i)=>{
    totalIncome += item.type=="income"? item.amount : 0;
    totalExpense += item.type=="expense"? item.amount : 0;

    if(f!="all" && item.type!=f && item.category!=f) return;

    let div = document.createElement("div");
    div.className = `item ${item.type=="income"? 'income-border' : 'expense-border'}`;
    div.innerHTML = `
      <div>
        <b>${item.title}</b> - ₹${item.amount}<br>
        <small>${item.category} | ${item.type} | ${item.date}</small>
      </div>
      <div>
        <button onclick="edit(${i})">Edit</button>
        <button onclick="del(${i})">X</button>
      </div>
    `;
    list.appendChild(div);
  });

  document.getElementById("incomeAmount").innerText = "₹"+totalIncome;
  document.getElementById("expenseAmount").innerText = "₹"+totalExpense;
  document.getElementById("balanceAmount").innerText = "₹"+(totalIncome-totalExpense);
}

function del(i){ data.splice(i,1); save(); show(); }
function edit(i){
  title.value = data[i].title;
  amount.value = data[i].amount;
  type.value = data[i].type;
  category.value = data[i].category;
  date.value = data[i].date;
  editIndex = i;
  document.getElementById("addBtn").innerText = "Update";
}

filter.addEventListener("change", show);
show();