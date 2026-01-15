// A reusable tag input component that allows users to add and remove tags/chips
// through a text input field. Tags are created by pressing enter by deafult and accepts "Tab" , " " , "," as delimiters and can be deleted via an "X" button,
// with duplicate tags prevented.

import * as React from "react";

import { X } from "lucide-react";
import { useState } from "react";

type DELIMITER_KEYS = readonly ["Enter", "Tab", " ", ","];
type DelimiterKey = DELIMITER_KEYS[number];

interface TagInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  change: (arg: string[]) => void;
  value: string[];
  delimiters?: DelimiterKey;
}

const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(
  ({ change, value, delimiters = "Enter" }, ref) => {
    const [inputValue, setInputValue] = useState<string>("");

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === delimiters && e.currentTarget.value.trim()) {
        e.preventDefault();
        const newTag = e.currentTarget.value.trim();
        if (!value.includes(newTag)) {
          change([...value, newTag]);
        }
        setInputValue("");
      }
    };

    const removeTag = (tagToRemove: string) => {
      change(value.filter((tag) => tag !== tagToRemove));
    };
    return (
      <div className="flex h-10 w-full mb-2 rounded-md border border-input/10 bg-white px-3 py-2 gap-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
        {value.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            className="flex items-center gap-1 px-2 py-1 text-sm bg-gray-100 rounded-md"
          >
            {tag}
            <X
              className="w-4 h-4 cursor-pointer hover:text-red-500"
              onClick={() => removeTag(tag)}
            />
          </span>
        ))}
        <input
          ref={ref}
          type="text"
          className="flex-1 outline-none border-none focus:ring-0"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type and press enter to add tags"
        />
      </div>
    );
  }
);
TagInput.displayName = "TagInput";

export { TagInput };
