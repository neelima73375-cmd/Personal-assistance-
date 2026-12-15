
function showSection(section) {
    if (section === "calendar") {
        document.getElementById("calendarSection")
            .scrollIntoView({ behavior: "smooth" });
    } else if (section === "tasks") {
        document.getElementById("taskForm")
            .scrollIntoView({ behavior: "smooth" });
    } else {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}
