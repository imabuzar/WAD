const submissions = [
  {
    id: 1,
    name: "Zainab Malik",
    email: "zainab.malik1@example.com",
    university: "NUST",
    graduationYear: 2027,
    submissionAt: "2026-10-12T08:14:22Z",
  },
  {
    id: 2,
    name: "Bilal Ahmed",
    email: "bilal.ahmed2@example.edu",
    university: "FAST-NUCES",
    graduationYear: 2027,
    submissionAt: "2026-10-12T10:45:10Z",
  },
  {
    id: 3,
    name: "Ayesha Khan",
    email: "ayesha.khan3@example.org",
    university: "COMSATS",
    graduationYear: 2028,
    submissionAt: "2026-10-13T07:02:54Z",
  },
  {
    id: 4,
    name: "Hamza Tariq",
    email: "hamza.tariq4@example.net",
    university: "GIKI",
    graduationYear: 2027,
    submissionAt: "2026-10-13T12:30:05Z",
  },
  {
    id: 5,
    name: "Sara Farooq",
    email: "sara.farooq5@example.com",
    university: "LUMS",
    graduationYear: 2027,
    submissionAt: "2026-10-14T09:19:41Z",
  },
  {
    id: 6,
    name: "Usman Siddiqui",
    email: "usman.siddiqui6@example.edu",
    university: "Quaid-i-Azam University",
    graduationYear: 2027,
    submissionAt: "2026-10-14T15:52:18Z",
  },
  {
    id: 7,
    name: "Hira Mahmood",
    email: "hira.mahmood7@example.com",
    university: "UET Lahore",
    graduationYear: 2028,
    submissionAt: "2026-10-15T11:08:33Z",
  },
  {
    id: 8,
    name: "Ali Raza",
    email: "ali.raza8@example.org",
    university: "PUCIT",
    graduationYear: 2027,
    submissionAt: "2026-10-15T17:41:09Z",
  },
  {
    id: 9,
    name: "Mariam Naveed",
    email: "mariam.naveed9@example.com",
    university: "ITU Lahore",
    graduationYear: 2027,
    submissionAt: "2026-10-16T08:27:50Z",
  },
  {
    id: 10,
    name: "Daniyal Butt",
    email: "daniyal.butt10@example.net",
    university: "IBA Karachi",
    graduationYear: 2028,
    submissionAt: "2026-10-16T14:11:26Z",
  },
  {
    id: 11,
    name: "Fatima Noor",
    email: "fatima.noor11@example.edu",
    university: "NUST",
    graduationYear: 2027,
    submissionAt: "2026-10-17T10:36:44Z",
  },
  {
    id: 12,
    name: "Saad Hussain",
    email: "saad.hussain12@example.com",
    university: "FAST-NUCES",
    graduationYear: 2028,
    submissionAt: "2026-10-17T16:59:12Z",
  },
  {
    id: 13,
    name: "Khadija Iqbal",
    email: "khadija.iqbal13@example.org",
    university: "LUMS",
    graduationYear: 2027,
    submissionAt: "2026-10-18T09:04:39Z",
  },
  {
    id: 14,
    name: "Omar Farooq",
    email: "omar.farooq14@example.com",
    university: "GIKI",
    graduationYear: 2027,
    submissionAt: "2026-10-18T13:22:15Z",
  },
  {
    id: 15,
    name: "Mahnoor Shah",
    email: "mahnoor.shah15@example.net",
    university: "COMSATS",
    graduationYear: 2027,
    submissionAt: "2026-10-19T11:48:02Z",
  },
  {
    id: 16,
    name: "Hassan Javed",
    email: "hassan.javed16@example.edu",
    university: "Quaid-i-Azam University",
    graduationYear: 2028,
    submissionAt: "2026-10-19T18:15:37Z",
  },
  {
    id: 17,
    name: "Laiba Asif",
    email: "laiba.asif17@example.com",
    university: "UET Lahore",
    graduationYear: 2027,
    submissionAt: "2026-10-20T07:50:21Z",
  },
  {
    id: 18,
    name: "Zeeshan Qureshi",
    email: "zeeshan.qureshi18@example.org",
    university: "PUCIT",
    graduationYear: 2027,
    submissionAt: "2026-10-20T14:29:48Z",
  },
  {
    id: 19,
    name: "Sana Mir",
    email: "sana.mir19@example.com",
    university: "ITU Lahore",
    graduationYear: 2028,
    submissionAt: "2026-10-21T10:12:55Z",
  },
  {
    id: 20,
    name: "Taha Kamran",
    email: "taha.kamran20@example.net",
    university: "IBA Karachi",
    graduationYear: 2027,
    submissionAt: "2026-10-21T16:40:19Z",
  },
  {
    id: 21,
    name: "Areeba Sohail",
    email: "areeba.sohail21@example.edu",
    university: "NUST",
    graduationYear: 2028,
    submissionAt: "2026-10-22T08:55:07Z",
  },
  {
    id: 22,
    name: "Faisal Rehman",
    email: "faisal.rehman22@example.com",
    university: "FAST-NUCES",
    graduationYear: 2027,
    submissionAt: "2026-10-22T15:03:60Z",
  },
  {
    id: 23,
    name: "Nadia Batool",
    email: "nadia.batool23@example.org",
    university: "LUMS",
    graduationYear: 2028,
    submissionAt: "2026-10-23T11:21:31Z",
  },
  {
    id: 24,
    name: "Kamran Aziz",
    email: "kamran.aziz24@example.com",
    university: "GIKI",
    graduationYear: 2027,
    submissionAt: "2026-10-23T17:38:14Z",
  },
  {
    id: 25,
    name: "Eman Zafar",
    email: "eman.zafar25@example.net",
    university: "COMSATS",
    graduationYear: 2028,
    submissionAt: "2026-10-24T09:16:52Z",
  },
  {
    id: 26,
    name: "Haris Sheikh",
    email: "haris.sheikh26@example.edu",
    university: "Quaid-i-Azam University",
    graduationYear: 2027,
    submissionAt: "2026-10-24T13:47:29Z",
  },
  {
    id: 27,
    name: "Rabia Choudhry",
    email: "rabia.choudhry27@example.com",
    university: "UET Lahore",
    graduationYear: 2028,
    submissionAt: "2026-10-25T10:09:43Z",
  },
  {
    id: 28,
    name: "Waqas Baig",
    email: "waqas.baig28@example.org",
    university: "PUCIT",
    graduationYear: 2027,
    submissionAt: "2026-10-25T16:24:11Z",
  },
  {
    id: 29,
    name: "Nimra Waheed",
    email: "nimra.waheed29@example.com",
    university: "ITU Lahore",
    graduationYear: 2027,
    submissionAt: "2026-10-26T08:33:58Z",
  },
  {
    id: 30,
    name: "Adnan Rauf",
    email: "adnan.rauf30@example.net",
    university: "IBA Karachi",
    graduationYear: 2028,
    submissionAt: "2026-10-26T14:57:04Z",
  },
  {
    id: 31,
    name: "Tooba Gillani",
    email: "tooba.gillani31@example.edu",
    university: "NUST",
    graduationYear: 2027,
    submissionAt: "2026-10-27T11:18:36Z",
  },
  {
    id: 32,
    name: "Moiz Haider",
    email: "moiz.haider32@example.com",
    university: "FAST-NUCES",
    graduationYear: 2027,
    submissionAt: "2026-10-27T17:44:20Z",
  },
];

function renderTable(data) {
  const container = document.querySelector("#data-container");

  if (data.length === 0) {
    const p = document.createElement("p");
    p.textContent = "No data found";
    container.replaceChildren(p);
    return;
  }

  const labels = ["ID", "Name", "Email", "University", "Graduation Year", "Submitted At"];

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  for (const label of labels) {
    const th = document.createElement("th");
    th.textContent = label;
    headerRow.appendChild(th);
  }
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  data.forEach((item) => {
    const tr = document.createElement("tr");

    Object.keys(item).forEach((key) => {
      const td = document.createElement("td");
      td.textContent = key === "submissionAt" ? new Date(item[key]).toLocaleString() : item[key];
      tr.append(td);
    });

    tbody.append(tr);
  });

  table.appendChild(tbody);

  container.replaceChildren(table);
}

function filterByName(arr, name) {
  const regex = new RegExp(name, "i");
  return arr.filter((item) => regex.test(item.name));
}

function sortBy(arr, type) {
  if (type === "name") {
    return arr.toSorted((a, b) => a.name.localeCompare(b.name));
  } else if (type === "date") {
    return arr.toSorted((a, b) => a.submissionAt.localeCompare(b.submissionAt));
  }
  return arr;
}

function reRenderTable() {
  const name = document.querySelector("input#name").value;
  const sortByType = document.querySelector("select#sort-by").value;

  const filtered = filterByName(submissions, name);
  const sorted = sortBy(filtered, sortByType);
  renderTable(sorted);
}

document.addEventListener("DOMContentLoaded", () => {
  const totalSubmissionSpan = document.querySelector("#total-submissions");
  totalSubmissionSpan.textContent = submissions.length;

  document.querySelector("input#name").addEventListener("input", reRenderTable);

  const selectElement = document.querySelector("select#sort-by");
  selectElement.value = localStorage.getItem("sortBy") || "default";

  selectElement.addEventListener("change", () => {
    localStorage.setItem("sortBy", selectElement.value);
    reRenderTable();
  });

  reRenderTable(submissions);
});
