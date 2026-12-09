"use client";

import React, { createContext, useContext } from "react";

// Per-course form settings, set from the course JSON:
//   formHiddenFields  -> field ids to remove from the form (e.g. ["branch"])
//   formBranchOptions -> if set, the branch select only offers these values
//   formBranchLabel   -> label shown for the branch select (e.g. "Training Mode"); key stays "branch"
const CourseFormContext = createContext({ hiddenFields: [], branchOptions: [], branchLabel: "" });

export function CourseFormScope({
  hiddenFields = [],
  branchOptions = [],
  branchLabel = "",
  children,
}) {
  return (
    <CourseFormContext.Provider value={{ hiddenFields, branchOptions, branchLabel }}>
      {children}
    </CourseFormContext.Provider>
  );
}

export const useCourseFormSettings = () => useContext(CourseFormContext);
