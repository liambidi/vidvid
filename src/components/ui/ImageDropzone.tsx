import * as React from "react"
import { cn } from "@/src/lib/utils"
import { motion } from "motion/react"
import { Upload, Image as ImageIcon, X } from "lucide-react"

interface ImageDropzoneProps {
  label: string;
  image?: string | null;
  onImageChange: (file: File | null, dataUrl: string | null) => void;
  className?: string;
}

export function ImageDropzone({ label, image, onImageChange, className }: ImageDropzoneProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageChange(file, e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageChange(null, null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className={cn("relative group", className)}>
      <div className="absolute -top-3 left-3 bg-[#0a0a0a] px-2 text-xs font-mono text-neutral-500 z-10">
        {label}
      </div>
      <motion.div
        className={cn(
          "relative flex flex-col items-center justify-center w-full h-[160px] rounded-lg border-2 border-dashed transition-all cursor-pointer overflow-hidden",
          isDragging ? "border-white bg-white/5" : "border-neutral-800 bg-[#0c0c0c] hover:border-neutral-700 hover:bg-neutral-900",
          image ? "border-solid border-neutral-800" : ""
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        whileHover={!image ? { scale: 1.01 } : {}}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
        />
        
        {image ? (
          <>
            <motion.img 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={image} 
              alt={label} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
              <span className="text-white text-sm font-medium flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Replace Image
              </span>
            </div>
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-red-500/80 rounded-md text-white opacity-0 group-hover:opacity-100 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-neutral-500 gap-3">
            <Upload className={cn("w-6 h-6", isDragging && "text-white animate-bounce")} />
            <div className="text-sm">
              <span className="font-semibold text-neutral-300">Click</span> or drag {label.toLowerCase()}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
