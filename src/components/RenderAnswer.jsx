/** Helper Component to Render Various Answer Types */

import { Circle } from "lucide-react";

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

export default RenderAnswer;
