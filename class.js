const mentors = [
    { name: "Alice Johnson", expertise: ["JavaScript", "React", "Node.js"] },
    { name: "Bob Smith", expertise: ["Python", "AI", "Machine Learning"] },
    { name: "Charlie Brown", expertise: ["Java", "Spring Boot", "Microservices"] },
    { name: "David Lee", expertise: ["HTML", "CSS", "Web Design"] }
];

function findMentor() {
    const userSkills = document.getElementById("skills").value.toLowerCase().split(", ");
    let bestMatch = null;
    let maxMatchCount = 0;

    mentors.forEach(mentor => {
        let matchCount = mentor.expertise.filter(skill => userSkills.includes(skill.toLowerCase())).length;
        if (matchCount > maxMatchCount) {
            maxMatchCount = matchCount;
            bestMatch = mentor;
        }
    });

    const resultDiv = document.getElementById("mentor-result");
    if (bestMatch) {
        resultDiv.innerHTML = `Your best mentor match is <strong>${bestMatch.name}</strong>!`;
    } else {
        resultDiv.innerHTML = "No exact match found. Try adding more skills!";
    }
}
