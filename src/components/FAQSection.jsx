// src/components/FAQSection.js
import React, { useState } from "react";
import { faqData } from "../../utils/data";
import { ChevronDown, ChevronUp, Circle } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null); // Tracks top-level FAQ open
  const [openSubIndex, setOpenSubIndex] = useState({}); // Tracks sub-level FAQ open per top-level index

  /** Toggle Top-Level FAQ */
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
    setOpenSubIndex({}); // Reset sub-faqs when switching top-level
  };

  /** Toggle Sub-Level FAQ */
  const toggleSubFAQ = (parentIndex, subIndex) => {
    setOpenSubIndex((prev) => ({
      ...prev,
      [parentIndex]: prev[parentIndex] === subIndex ? null : subIndex,
    }));
  };

  return (
    <div className="faq-section max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
        FAQ Section
      </h2>

      <div className="space-y-6">
        {faqData.map((faq, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-sm overflow-hidden transition"
          >
            {/* Top-level Question Header */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-4 bg-gray-100 hover:bg-gray-200 transition"
            >
              <span className="text-lg font-semibold text-gray-800">
                {faq.question}
              </span>
              {openIndex === index ? (
                <ChevronUp className="w-6 h-6 text-gray-600" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-600" />
              )}
            </button>

            {/* Top-level Answer Area */}
            {openIndex === index && (
              <div className="p-4 bg-white transition">
                {faq.subFaqs ? (
                  <div className="space-y-4">
                    {faq.subFaqs.map((sub, subIndex) => (
                      <div
                        key={subIndex}
                        className="border border-gray-200 rounded-lg shadow-sm"
                      >
                        {/* Sub-level Question Header */}
                        <button
                          onClick={() => toggleSubFAQ(index, subIndex)}
                          className="w-full flex justify-between items-center p-3 bg-gray-50 hover:bg-gray-100 transition"
                        >
                          <span className="text-base font-medium text-gray-800">
                            {sub.subQuestion}
                          </span>
                          {openSubIndex[index] === subIndex ? (
                            <ChevronUp className="w-5 h-5 text-gray-600" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-600" />
                          )}
                        </button>

                        {/* Sub-level Answer Card */}
                        {openSubIndex[index] === subIndex && (
                          <div className="p-4 bg-white rounded-b-lg">
                            <div className="border border-gray-200 shadow-md rounded-lg p-4">
                              <RenderAnswer answer={sub.answer} />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-gray-200 shadow-md rounded-lg p-4">
                    <RenderAnswer answer={faq.answer} />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Helper Component to Render Various Answer Types */
const RenderAnswer = ({ answer }) => {
  return (
    <div className="space-y-4">
      {answer.map((item, index) => {
        if (item.type === "paragraph") {
          return (
            <p
              key={index}
              className={`text-gray-700 leading-relaxed ${
                item.bold ? "font-semibold" : ""
              }`}
            >
              {item.content}
            </p>
          );
        }

        if (item.type === "bullets") {
          return (
            <ul key={index} className="space-y-2">
              {item.items.map((bullet, bulletIndex) => (
                <li key={bulletIndex} className="flex items-start space-x-2">
                  <Circle className="w-4 h-4 text-gray-500 mt-1" />
                  <span className="text-gray-700">{bullet}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (item.type === "time") {
          return (
            <h4
              key={index}
              className="text-lg font-bold text-gray-900 mt-2 border-t pt-2"
            >
              {item.content}
            </h4>
          );
        }

        return null;
      })}
    </div>
  );
};

export default FAQSection;
