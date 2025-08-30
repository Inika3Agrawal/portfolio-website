import React from "react";


const EducationCards = ({education}) => {
  return (
    
      
        <div className="p-10 rounded-2xl bg-gray-800 shadow-md">
          <p className="text-white font-medium">{education.educationTitle}</p>
          <p className="text-white/60">
            {education.schoolName} • {education.fromDate} •{education.toDate}• CGPA: {education.grade}
          </p>
        </div>
    
   
  );
};

export default EducationCards;
