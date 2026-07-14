let Menu = document.querySelector('.menu'); 
let TaskContainer = document.querySelector('.task-container');
let FilterBalance = document.querySelector('.filter-balance');
let TitleInput = document.querySelector('.title-input');
let SumInput = document.querySelector('.sum-input');

let GeneralBalance = document.getElementById('general-balance');
let TotalIncome = document.getElementById('total-income');
let TotalExpenses = document.getElementById('total-expenses');

function getTransactions() {
    return JSON.parse(localStorage.getItem('transaction')) || []
}
let transactionList = getTransactions()

function renderTask(transactionsToRender) {

    TaskContainer.innerHTML = '';
    let html = ''


    let allTransactions = getTransactions()
    let incomeSum = 0;
    let expenseSum = 0;

    allTransactions.forEach(item => {
        if (item.type === 'income') {
            incomeSum += +item.amount;
        } else if (item.type === 'expense') {
            expenseSum += +item.amount;
        }
    });


    GeneralBalance.textContent = `${incomeSum - expenseSum}$`;
    TotalIncome.textContent = `${incomeSum}$`;
    TotalExpenses.textContent = `${expenseSum}$`;

    

    transactionsToRender.forEach(item => {
        let colorClass = item.type === 'income' ? 'income-card' : 'expense-card';
        let sign = item.type === 'expense' ? '-' : '+';

        html += `
            <li class="${colorClass}">
                <h3 class="title">${item.title}</h3>
                <p class="amount">${sign}${item.amount}$</p>
                <button class="delete-btn" data-id="${item.id}">Удалить</button>
            </li>
        `;
    });
    TaskContainer.innerHTML = html
}

Menu.addEventListener('click', ({target}) => {
    transactionList = getTransactions()

    if (target.classList.contains('add-btn')) {
        let type = FilterBalance.value;
        let sum = SumInput.value.trim();
        let title = TitleInput.value.trim();

        if (sum === '' || title === '' || type === 'all') {
            alert('Заполните поля и выберите тип (Доход/Расход)!');
            return;
        }

        let newObj = {
            id: Date.now(),
            title: title, 
            amount: Math.abs(+sum), 
            type: type
        };

        transactionList.push(newObj);
        localStorage.setItem('transaction', JSON.stringify(transactionList));

        TitleInput.value = '';
        SumInput.value = '';
        

        FilterBalance.value = 'all'; 
        renderTask(transactionList);
    }
});

TaskContainer.addEventListener('click', ({target}) => {
    transactionList = getTransactions()
    
    if (target.classList.contains('delete-btn')) {
        let dataId = +target.dataset.id;
        let FilterData = transactionList.filter(item => item.id !== dataId);

        localStorage.setItem('transaction', JSON.stringify(FilterData));
        

        let currentFilter = FilterBalance.value;
        if (currentFilter === 'all') {
            renderTask(FilterData);
        } else {
            renderTask(FilterData.filter(item => item.type === currentFilter));
        }
    }
});


FilterBalance.addEventListener('change', ({target}) => {
    let filter = target.value;
    transactionList = getTransactions()

    if (filter === 'all') {
        renderTask(transactionList);
    } else {
        let filteredData = transactionList.filter(item => item.type === filter);

        renderTask(filteredData);
    }
});


renderTask(getTransactions())