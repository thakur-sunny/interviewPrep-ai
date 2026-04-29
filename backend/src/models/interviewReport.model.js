const mongoose = require("mongoose");

const technicalQuestionSchema = new mongoose(
  {
    question: {
      type: String,
      required: true,
    },
    intentions: {
      type: String,
      required: String,
    },
    answers: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const behavaoralQuestionSchema = new mongoose(
  {
    question: {
      type: String,
      required: true,
    },
    intentions: {
      type: String,
      required: String,
    },
    answers: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const skillGapSchema = new mongoose(
  {
    skills: {
      type: String,
      type: required,
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
  },
  {
    _id: false,
  },
);

const preprationSchema = new mongoose({
  day: {
    type: Number,
    required: true,
  },
  focus: {
    type: String,
    required: true,
  },
  skills: [
    {
      type: String,
      required: true,
    },
  ],
},{
    _id:false
});

const interviewReportSchema = new mongoose({
  jobDescription: {
    type: String,
    required: true,
  },
  resume: {
    type: String,
  },
  selfDescription: {
    type: String,
  },

  technicalQuestion: [technicalQuestionSchema],
  behavaoralQuestion: [behavaoralQuestionSchema],
  skillGap: [skillGapSchema],
  preprationPlan=[preprationSchema]
},{
    timestamp:true
});


const interviewReportModel = mongoose.model("InterviewRport",interviewReportSchema);


module.exports=interviewReportModel;
