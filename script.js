document.getElementById("runBtn").addEventListener("click", () => {
  const output = document.getElementById("output");
  output.innerHTML = ""; 

  const profile = {
    name: "Himant sagar",
    age: 19,
    skills: ["HTML", "CSS", "JavaScript"],
    contact: {
      email: "himantsagar1@gmail.com",
      phone: "8791474775"
    }
  };

  output.innerHTML +=` <strong>🧾 My Profile Details:</strong><br>`;

  for (let key in profile) {
    const value = profile[key];

    if (typeof value === "object") {
      output.innerHTML +=` <strong>${key}:</strong> ${JSON.stringify(value, null, 2)}<br>`;
    } else {
      output.innerHTML += `<strong>${key}:</strong> ${value}<br>`;
    }
    }
});