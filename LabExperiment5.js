let enrollments = [
    {studentName:"Arun", rollNumber:"101", courseName:"JavaScript", department:"CSE", status:"Enrolled"},
    {studentName:"Priya", rollNumber:"102", courseName:"React JS", department:"CSE", status:"Enrolled"},
    {studentName:"Kumar", rollNumber:"103", courseName:"JavaScript", department:"CSE", status:"Pending"},
    {studentName:"Divya", rollNumber:"104", courseName:"Python", department:"IT", status:"Enrolled"},
    {studentName:"Ravi", rollNumber:"105", courseName:"Python", department:"IT", status:"Enrolled"}
];


function display() {

    let dept = document.getElementById("dept").value;

   
    let students = enrollments.filter(function(s) {
        return s.department == dept;
    });

  
    let names = students.map(function(s) {
        return s.studentName;
    });

    let jsStudents = students.filter(function(s) {
        return s.courseName == "JavaScript";
    });

    let jsNames = jsStudents.map(function(s) {
        return s.studentName;
    });

    let count = jsStudents.reduce(function(total, s) {
        return total + (s.status == "Enrolled" ? 1 : 0);
    }, 0);


    let result = "";

    result += "<p>Selected Department: " + dept + "</p>";
    result += "<p>Students: " + names.join(", ") + "</p>";
    result += "<p>JavaScript Students: " + jsNames.join(", ") + "</p>";
    result += "<p>Enrolled JavaScript Students: " + count + "</p>";


    result += "<table border='1' cellpadding='10'>";

    result += "<tr><th>Name</th><th>Roll No</th><th>Course</th><th>Department</th><th>Status</th></tr>";

    students.forEach(function(s) {
        result += "<tr>";
        result += "<td>" + s.studentName + "</td>";
        result += "<td>" + s.rollNumber + "</td>";
        result += "<td>" + s.courseName + "</td>";
        result += "<td>" + s.department + "</td>";
        result += "<td>" + s.status + "</td>";
        result += "</tr>";
    });

    result += "</table>";

    document.getElementById("output").innerHTML = result;
}
display();