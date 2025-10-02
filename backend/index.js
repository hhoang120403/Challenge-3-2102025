const express = require('express');
const app = express();
const port = 3000;

const data = [{
    "student_id": "STDA",
    "student_name": "Student A",
    "attendance": [
        { "date": "2025-06-01", "status": "ATTEND" },
        { "date": "2025-06-02", "status": "ATTEND" },
        { "date": "2025-06-03", "status": "ABSENT" },
        { "date": "2025-06-04", "status": "ATTEND" },
        { "date": "2025-06-05", "status": "ATTEND" },
        { "date": "2025-06-06", "status": "ATTEND" },
        { "date": "2025-06-07", "status": "ATTEND" },
        { "date": "2025-06-08", "status": "ATTEND" },
        { "date": "2025-06-09", "status": "ATTEND" },
        { "date": "2025-06-10", "status": "ATTEND" },
        { "date": "2025-06-11", "status": "ATTEND" },
        { "date": "2025-06-12", "status": "ATTEND" },
        { "date": "2025-06-13", "status": "ATTEND" },
        { "date": "2025-06-14", "status": "ATTEND" },
        { "date": "2025-06-15", "status": "ATTEND" },
        { "date": "2025-06-16", "status": "ATTEND" }
    ],
    "assignments": [
        { "date": "2025-06-01", "name": "HW 1", "submitted": true },
        { "date": "2025-06-08", "name": "HW 2", "submitted": true }
    ],
    "contacts": []
},
{
    "student_id": "STDB",
    "student_name": "Student B",
    "attendance": [
        { "date": "2025-06-01", "status": "ATTEND" },
        { "date": "2025-06-02", "status": "ABSENT" },
        { "date": "2025-06-03", "status": "ATTEND" },
        { "date": "2025-06-04", "status": "ABSENT" },
        { "date": "2025-06-05", "status": "ATTEND" },
        { "date": "2025-06-06", "status": "ABSENT" },
        { "date": "2025-06-07", "status": "ATTEND" },
        { "date": "2025-06-08", "status": "ABSENT" },
        { "date": "2025-06-09", "status": "ATTEND" },
        { "date": "2025-06-10", "status": "ATTEND" },
        { "date": "2025-06-11", "status": "ATTEND" },
        { "date": "2025-06-12", "status": "ABSENT" },
        { "date": "2025-06-13", "status": "ABSENT" },
        { "date": "2025-06-14", "status": "ABSENT" },
        { "date": "2025-06-15", "status": "ATTEND" },
        { "date": "2025-06-16", "status": "ATTEND" }
    ],
    "assignments": [
        { "date": "2025-06-01", "name": "HW 1", "submitted": true },
        { "date": "2025-06-08", "name": "HW 2", "submitted": false }
    ],
    "contacts": [
        { "date": "2025-06-20", "status": "FAILED" },
        { "date": "2025-06-22", "status": "FAILED" }
    ]
},
{
    "student_id": "STDC",
    "student_name": "Student C",
    "attendance": [
        { "date": "2025-06-01", "status": "ABSENT" },
        { "date": "2025-06-02", "status": "ATTEND" },
        { "date": "2025-06-03", "status": "ATTEND" },
        { "date": "2025-06-04", "status": "ABSENT" },
        { "date": "2025-06-05", "status": "ATTEND" },
        { "date": "2025-06-06", "status": "ATTEND" },
        { "date": "2025-06-07", "status": "ATTEND" },
        { "date": "2025-06-08", "status": "ABSENT" },
        { "date": "2025-06-09", "status": "ATTEND" },
        { "date": "2025-06-10", "status": "ABSENT" },
        { "date": "2025-06-11", "status": "ATTEND" },
        { "date": "2025-06-12", "status": "ABSENT" },
        { "date": "2025-06-13", "status": "ATTEND" },
        { "date": "2025-06-14", "status": "ATTEND" },
        { "date": "2025-06-15", "status": "ATTEND" },
        { "date": "2025-06-16", "status": "ATTEND" }
    ],
    "assignments": [
        { "date": "2025-06-01", "name": "HW 1", "submitted": false },
        { "date": "2025-06-08", "name": "HW 2", "submitted": false }
    ],
    "contacts": [
        { "date": "2025-06-20", "status": "FAILED" },
        { "date": "2025-06-22", "status": "FAILED" },
        { "date": "2025-06-24", "status": "FAILED" }
    ]
}];

const criteria = {
    attendThreshold: 0.75,
    completionThreshold: 0.5,
    contactThreshold: 2,
}

const riskLevelMap = {
    0: 'LOW',
    1: 'LOW',
    2: 'MEDIUM',
    3: 'HIGH'
}

const getRiskLevel = (score) => {
    return riskLevelMap[score] || 'UNKNOWN';
}

const getScore = (student) => {
    let scores = 0;
    let attendCount = student.attendance.filter((attend) => attend.status === 'ATTEND').length;
    let completionCount = student.assignments.filter((assignment) => assignment.submitted).length;
    let contactCount = student.contacts.filter((contact) => contact.status === 'FAILED').length;
    scores += attendCount / student.attendance.length < criteria.attendThreshold ? 1 : 0;
    scores += completionCount / student.assignments.length < criteria.completionThreshold ? 1 : 0;
    scores += contactCount >= criteria.contactThreshold ? 1 : 0;
    return {
        student_id: student.student_id,
        student_name: student.student_name,
        scores,
    }

}

app.use(express.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

app.get('/students', (req, res) => {
    res.json(data);
});

app.post('/students/:id', (req, res) => {
    const { id } = req.params;
    const student = data.find((item) => item.student_id === id);
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
});

app.post('/students/:id/evaluate', (req, res) => {
    const { id } = req.params;
    const student = data.find((item) => item.student_id === id);
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }

    const students = getScore(student);

    const riskResult = getRiskLevel(students.scores);
    student.risk_level = riskResult;
    res.json(student);
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

