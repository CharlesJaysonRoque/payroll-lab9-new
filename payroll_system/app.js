const array = [];
let editArray = null;

const a = document.getElementById('empName');
const b = document.getElementById('hours');
const c = document.getElementById('rate');
const d = document.getElementById('tax');
const e = document.getElementById('otherDed');

const PayrollTable = document.getElementById('payrollTbody')
const warningLabel = document.getElementById('msg');
const AddPayrollButton = document.querySelector('#submitBtn');

const EmployeeCount = document.getElementById('sumEmployees')
const SumGross = document.getElementById('sumGross')
const SumDeduction = document.getElementById('sumDed')
const SUmNetpay = document.getElementById('sumNet')

const clearTable = document.querySelector('#clearAllBtn')
const clearform = document.querySelector('#resetBtn')

clearTable.addEventListener('click', () => {
    PayrollTable.innerHTML = ``

    EmployeeCount.textContent = "0";
    SumGross.textContent = "₱0.00";
    SumDeduction.textContent = "₱0.00";
    SUmNetpay.textContent = "₱0.00";
})

clearform.addEventListener('click', () => {
    a.value = '';
    b.value = '';
    c.value = '';
    d.value = 10;
    e.value = 0;
})

function deleterow(row) {
    array.splice(row, 1);
    PayrollTable.innerHTML = ``

    let totalgross = 0;
    let totaldeduction = 0;
    let totalnetpay = 0;

    LoadTable();
}

function editrow(row) {
    AddPayrollButton.textContent = "Update Payroll";
    editArray = row;

    a.value = array[row][1];
    b.value = array[row][2];
    c.value = array[row][3];
    d.value = array[row][5];
    e.value = array[row][6];
}

AddPayrollButton.addEventListener('click', () => {
    PayrollTable.innerHTML = ``

    const EmployeeName = a.value;
    const HoursWork = Number(b.value);
    const HoursRate = Number(c.value);
    const Tax = Number(d.value);
    const OtherDeduction = Number(e.value);

    if (Tax > 100 || !EmployeeName || HoursWork <= 0 || HoursRate <= 0) {
        alert("Error: Tax must not exceed 100 and all fields must be filled out correctly");
        return;
    }
    else {
        let f = HoursWork * HoursRate;
        let g = f * (Tax / 100);
        let h = f - (g + OtherDeduction);

        let gross = f.toFixed(2);
        let taxDeducted = g.toFixed(2);
        let netpay = h.toFixed(2);

        let totalgross = 0;
        let totaldeduction = 0;
        let totalnetpay = 0;

        if (editArray !== null) {
            array[editArray] = [editArray + 1, EmployeeName, HoursWork, HoursRate, gross, Tax, OtherDeduction, netpay];
            editArray = null;
            AddPayrollButton.textContent = "Add Payroll";
        } else {
            array.push([array.length + 1, EmployeeName, HoursWork, HoursRate, gross, Tax, OtherDeduction, netpay]);
        }

        LoadTable();

        a.value = '';
        b.value = '';
        c.value = '';
        d.value = 10;
        e.value = 0;
    }
});

function LoadTable() {
    PayrollTable.innerHTML = ``;
    let totalgross = 0;
    let totaldeduction = 0;
    let totalnetpay = 0;

    for (let i = 0; i < array.length; i++) {
        PayrollTable.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${array[i][1]}</td>
                <td>${array[i][2]}</td>
                <td>${array[i][3]}</td>
                <td>${array[i][4]}</td>
                <td>${array[i][5]}</td>
                <td>${array[i][6]}</td>
                <td>${array[i][7]}</td>
                <td>
                    <button onclick='deleterow(${i})'>Delete</button>
                    <button onclick='editrow(${i})'>Edit</button>
                </td>
            </tr>
        `;
        totalgross += Number(array[i][4]);
        totaldeduction += Number(array[i][6]);
        totalnetpay += Number(array[i][7]);
    }

    EmployeeCount.textContent = array.length;
    SumGross.textContent = "₱" + totalgross.toFixed(2);
    SumDeduction.textContent = "₱" + totaldeduction.toFixed(2);
    SUmNetpay.textContent = "₱" + totalnetpay.toFixed(2);
}



