fetch("fetch_students.php")
    .then(response => response.json())
    .then(data => {
        const tbody = document.querySelector("#studentTable tbody");

        data.forEach(student => {
            let row = `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.course}</td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    })
    .catch(error => console.error(error));
