const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent, deleteStudent } = require("./students-service");
const { ApiError } = require("../../utils");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    const students = await getAllStudents(req.query);
    res.status(200).json({
        success: true,
        data: students
    });
});

const handleAddStudent = asyncHandler(async (req, res) => {
    const {name, email} = req.body;
    if(!name || !email) throw new ApiError(400, "Missing required fields");

    const result = await addNewStudent(req.body);
    res.status(201).json({
        success: true,
        message: result.message
    });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    const {id} = req.params;
    if(!id || isNaN(parseInt(id))) throw new ApiError(400, "Invalid student ID");

    const payload = {...req.body, userId: parseInt(id)};
    const result = await updateStudent(payload);
    res.status(200).json({
        success: true,
        message: result.message
    });
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const {id} = req.params;
    if(!id || isNaN(parseInt(id))) throw new ApiError(400, "Invalid student ID");

    const student = await getStudentDetail(parseInt(id));
    res.status(200).json({
        success: true,
        data: student
    });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    const {id} = req.params;
    const {status, reviewerId} = req.body;

    if(!id || isNaN(parseInt(id)) || status === undefined || !reviewerId) throw new ApiError(400, "Missing required fields");

    const payload = {
        userId: parseInt(id),
        reviewerId,
        status
    };

    const result = await setStudentStatus(payload);
    res.status(200).json({
        success: true,
        message: result.message
    });
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
    const {id} = req.params;

    if(!id || isNaN(parseInt(id))) throw new ApiError(400, "Invalid student ID");

    const result = await deleteStudent(parseInt(id));

    res.status(200).json({
        success: true,
        message: result.message
    });
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
    handleDeleteStudent,
};
