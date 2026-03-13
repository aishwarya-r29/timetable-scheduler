document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("addStudentForm");

  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const roll = document.getElementById("rollNumber").value.trim();
    const password = document.getElementById("studentPassword").value.trim();

    console.log("Submitting:", roll, password);

    const { data, error } = await db
      .from("students")
      .insert([
        {
          roll_no: roll,
          password: password
        }
      ]);

    if (error) {
      console.error(error);
      alert("Error: " + error.message);
      return;
    }

    alert("Student registered successfully");

    form.reset();

  });

});