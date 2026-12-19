document.getElementById("groupForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value;
    const subject = document.getElementById("subject").value;
    const time = document.getElementById("time").value;
    const platform = document.getElementById("platform").value;
  
    const listItem = document.createElement("li");
    listItem.innerText = `👤 ${name} | 📖 ${subject} | 🕒 ${time} | 💬 ${platform}`;
  
    document.getElementById("groupList").appendChild(listItem);
  
    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("time").value = "";
    document.getElementById("platform").value = "";
  });
  