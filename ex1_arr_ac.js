
const Employee = [];
const Add = () => {
    const Id = document.getElementById('id').value.trim();
    const Name = document.getElementById('name').value.trim();
    const Gender = document.getElementById('gender').value;
    const Address = document.getElementById('address').value.trim();
    const Salary = document.getElementById('salary').value.trim();
    if (Id === "" || Name === "" || Gender === "" || Address === "" || Salary === "") {
        Swal.fire({
            icon: "error",
            title: "Please enter all information!"
        });
        return;
    }
    Employee.push({ Id, Name, Gender, Address, Salary });

    Swal.fire({
        title: "Add employee success",
        icon: "success"
    });
};
const View = () => {
    let show = `
    <table class="table w-50 mx-auto mt-2 table-primary">
        <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Address</th>
            <th>Salary</th>
        </tr>
    `;
    Employee.forEach(item => {
        show += `
        <tr>
            <td>${item.Id}</td>
            <td>${item.Name}</td>
            <td>${item.Gender}</td>
            <td>${item.Address}</td>
            <td>${item.Salary}</td>
        </tr>
        `;
    });

  
    document.getElementById('show-information').innerHTML = show;
};
const Search = () => {
    const key_word = prompt("Enter employee Id you to search:");
    if (!key_word) return;
    const found = Employee.filter( e => e.Id.toLowerCase() === key_word.toLowerCase());
    if (found.length > 0) {
        Swal.fire({
            title: "Search success",
            icon: "success"
        });

        let show = `
        <table class="table w-50 mx-auto mt-2 table-primary">
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Address</th>
                <th>Salary</th>
            </tr>
        `;
        found.forEach(e => {
            show += `
            <tr>
                <td>${e.Id}</td>
                <td>${e.Name}</td>
                <td>${e.Gender}</td>
                <td>${e.Address}</td>
                <td>${e.Salary}</td>
            </tr>
            `;
        });

        
        document.getElementById('show-information').innerHTML = show;
    } else {
        Swal.fire({
            icon: "error",
            title: "Id employee not found!"
        });
    }
};
const Delete = () => {
    const id = prompt("Enter employee Id you want to delete:");
    if (!id) return;

    const index = Employee.findIndex(e => e.Id === id);

    if (index !== -1) {
        Employee.splice(index, 1);
        Swal.fire({
            icon: "success",
            title: "Delete success"
        });
        View();
    } else {
        Swal.fire({
            icon: "error",
            title: "Employee not found"
        });
    }
};

