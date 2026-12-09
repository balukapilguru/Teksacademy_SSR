"use client";

import React, { useMemo } from "react";
import ReusableForm from "@/components/ReusableForm";
import { CourseFormScope, useCourseFormSettings } from "@/components/coursePage/CourseFormScope";

const getCourseLabel = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    const firstValue = value.find((item) => item !== undefined && item !== null);
    return getCourseLabel(firstValue);
  }
  if (typeof value === "object") {
    // formCourseName (set per course in the listing/course JSON) wins when present
    // Prefer human-readable fields; programName is usually a URL slug so use it last
    return (
      value.formCourseName ||
      value.programName ||
      value.heading ||
      value.courseName ||
      value.course ||
      value.title ||
      value.name ||
      ""
    );
  }
  return "";
};

// Convert a hyphenated slug into a readable Title Case string
const formatSlugToLabel = (value = "") => {
  if (!value || typeof value !== "string") return value;
  // If the value contains a hyphen and no spaces it's likely a slug
  if (!value.includes("-") || value.includes(" ")) return value;
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

const isMeaningfulCourseLabel = (label) => {
  if (typeof label !== "string") return Boolean(label);

  const normalizedLabel = label.trim().toLowerCase();
  return (
    normalizedLabel !== "" &&
    normalizedLabel !== "course" &&
    normalizedLabel !== "course enquiry" &&
    normalizedLabel !== "course details"
  );
};

const normalizeCourseInput = (value) => {
  const label = getCourseLabel(value);
  const cleaned = isMeaningfulCourseLabel(label) ? label : "";
  // If it still looks like a slug, convert it to readable text
  return formatSlugToLabel(cleaned);
};

export default function Popupform({
  show,
  onClose,
  course,
  courseName,
  university,
  source,
  onSubmit,
  title = "Enquiry Form",
  subtitle = "Please fill in the details below and our team will contact you shortly.",
  formType = "enquiry",
  buttonText = "Submit",
  successMessage = "Thank you! We'll contact you soon.",
  disableCourseField = false,
  courses = [],
}) {
  // When the course prop is only a name (e.g. opened from the course page's
  // offering table), fall back to the course page's per-course form settings.
  const inheritedSettings = useCourseFormSettings();
  if (!show) return null;

  const initialCourse = normalizeCourseInput(courseName) || normalizeCourseInput(course);
  const initialValues = useMemo(
    () => ({ course: initialCourse, branch: university || "" }),
    [initialCourse, university]
  );


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden max-h-[calc(100dvh-2rem)] flex flex-col">
        <button
          type="button"
          onClick={onClose}
          className="absolute cursor-pointer right-4 top-4 rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-200 z-10"
          aria-label="Close form modal"
        >
          Close
        </button>
        <div className="p-6 md:p-8 overflow-y-auto overscroll-contain">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">{title}</h2>
          <p className="text-sm text-gray-600 mb-6">{subtitle}</p>
          <CourseFormScope
            hiddenFields={course?.formHiddenFields || inheritedSettings.hiddenFields}
            branchOptions={course?.formBranchOptions || inheritedSettings.branchOptions}
            branchLabel={course?.formBranchLabel || inheritedSettings.branchLabel}
          >
            <ReusableForm
              formType={formType}
              initialValues={initialValues}
              onSubmit={onSubmit}
              buttonText={buttonText}
              successMessage={successMessage}
              disableCourseField={disableCourseField}
              courses={courses}
            />
          </CourseFormScope>
        </div>
      </div>
    </div>
  );
}
