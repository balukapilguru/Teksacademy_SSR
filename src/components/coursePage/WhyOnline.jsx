"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import LegacyCard from "../coursePage/LegacyCard";
import CoursepageHeading from "../../utility/CoursepageHeading";
import RichTextRenderer from "./RichTextRenderer";

const renderParagraph = (value) =>
  value?.type === "richText" ? (
    <RichTextRenderer content={value.content} />
  ) : (
    value
  );

const WhyOnline = ({ data }) => {
  const [expanded, setExpanded] = useState(false);

  if (!data) return null
  return (
    <section className=" py-4 md:mt-12 bg-[#fbf5f6] relative rounded-lg">
      <div className=" ">

        {/* Header Section */}
        <div className="text-left lg:px-6">
          {/* Heading Section */}
          <div className="mb-8">
            <h2>
              <CoursepageHeading data={data?.heading} />

            </h2>


          </div>

          {/* Legacy Cards Section */}
          <div className="my-8">
            <LegacyCard data={data?.legacyCards} />
          </div>

          {/* Image Section */}
          {data?.image?.src && data.image.src !== "null" && (
            <div className="my-8 flex justify-center">
              <div className="relative w-full max-w-2xl h-64 md:h-80 bg-[#fbf5f6] rounded-lg overflow-hidden">
                <Image
                  src={data.image.src}
                  alt={data.image.alt || "Why Online Program"}
                  className="w-full h-full object-cover bg-[#fbf5f6]"
                  width={100}
                  height={100}
                />
              </div>
            </div>
          )}

          {/* Description Content */}
          <div className="space-y-4">
            {/* Always visible content */}
            <div className="text-md md:text-lg text-gray-600 leading-relaxed font-normal text-justify">
              {data?.initialDescription?.type === "richText" ? (
                <RichTextRenderer content={data.initialDescription.content} />
              ) : (
                data?.initialDescription
              )}
            </div>
            {/* Collapsible Content */}
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="overflow-hidden space-y-4"
                >
                  {data?.description?.[0]?.firstDescription && (
                    <p className="text-md text-justify md:text-lg text-gray-600 leading-relaxed font-normal">
                      {renderParagraph(data.description[0].firstDescription)}
                    </p>
                  )}
                  {data?.description?.[1]?.secondDescription && (
                    <p className="text-md text-justify md:text-lg text-gray-600 leading-relaxed font-normal">
                      {renderParagraph(data.description[1].secondDescription)}
                    </p>
                  )}
                    {data?.description?.[2]?.thirdDescription && (
                    <p className="text-md text-justify md:text-lg text-gray-600 leading-relaxed font-normal">
                      {renderParagraph(data.description[2].thirdDescription)}
                    </p>
                  )}
                  {data?.description?.[3]?.fourthDescription && (
                    <p className="text-md text-justify md:text-lg text-gray-600 leading-relaxed font-normal">
                      {renderParagraph(data.description[3].fourthDescription)}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Expand/Collapse Button */}
        <div className="flex justify-center mt-8">
          <motion.button
            onClick={() => setExpanded(!expanded)}
            className="w-12 h-12 flex items-center justify-center cursor-pointer rounded-full bg-[#2a619d] text-white shadow-lg hover:bg-[#a31930] transition-colors duration-200"
            whileTap={{ scale: 0.9 }}
            animate={{ y: expanded ? -5 : 5 }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            {expanded ? (
              <FaChevronUp className="w-5 h-5" />
            ) : (
              <FaChevronDown className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default WhyOnline;
