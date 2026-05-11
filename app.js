document.getElementById("fecha").innerHTML =
new Date().toLocaleString();

fetch("data/supervisores.json")

.then(response => response.json())

.then(data => {

    let tabla = document.getElementById("tablaBody");

    let labels = [];
    let valores = [];

    data.forEach(item => {

        tabla.innerHTML += `

        <tr>

            <td>${item.nombre}</td>
            <td>${item.empresa}</td>
            <td>${item.dz}</td>
            <td>${item.cumplimiento}%</td>

        </tr>

        `;

        labels.push(item.nombre);
        valores.push(item.cumplimiento);

    });

    new Chart(
        document.getElementById('chartSupervisores'),
        {

            type:'bar',

            data:{

                labels:labels,

                datasets:[{

                    label:'Cumplimiento',

                    data:valores,

                    borderRadius:10

                }]

            }

        }
    );

});