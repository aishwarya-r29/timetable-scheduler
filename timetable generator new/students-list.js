async function loadStudents() {

  const tableBody =
    document.querySelector("#studentsTable tbody");

  const { data, error } = await supabaseClient
    .from("students")
    .select("*")
    .order("createdAt", { ascending: false });

  if (error) {
    console.log(error);
    return;
  }

  tableBody.innerHTML = "";

  data.forEach((student) => {

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${student.roll_no}</td>
      <td>${new Date(student.createdAt).toLocaleString()}</td>
    `;

    tableBody.appendChild(tr);

  });

}

document.addEventListener("DOMContentLoaded", loadStudents);