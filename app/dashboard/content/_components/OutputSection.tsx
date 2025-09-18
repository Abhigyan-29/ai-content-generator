import React, { useEffect, useRef } from "react";
import "@toast-ui/editor/dist/toastui-editor.css";
import { Editor } from "@toast-ui/react-editor";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

interface Props {
  aiOutput: string;
}

function OutputSection({ aiOutput }: Props) {
  const editorRef = useRef<Editor | null>(null);

  // Whenever aiOutput changes, update editor content
  useEffect(() => {
    if (editorRef.current) {
      const editorInstance = editorRef.current.getInstance();
      if (aiOutput) {
        editorInstance.setMarkdown(aiOutput); // update editor with AI output
      }
    }
  }, [aiOutput]);

  // Copy button handler
  const handleCopy = () => {
    if (editorRef.current) {
      const text = editorRef.current.getInstance().getMarkdown();
      navigator.clipboard.writeText(text);
    }
  };

  return (
    <div className="bg-white shadow-lg border rounded-lg">
      <div className="flex justify-between items-center p-5">
        <h2 className="font-medium text-lg">Your Result</h2>
        <Button className="flex gap-2" onClick={()=>navigator.clipboard.writeText(aiOutput)}>
          <Copy className="w-4 h-4 mr-2" />
          Copy
        </Button>
      </div>

      <Editor
        ref={editorRef}
        initialValue="Your results will appear here!"
        initialEditType="wysiwyg"
        height="600px"
        useCommandShortcut={true}
        onChange={() => {
          const instance = editorRef.current?.getInstance();
          if (instance) {
            console.log(instance.getMarkdown());
          }
        }}
      />
    </div>
  );
}

export default OutputSection;
