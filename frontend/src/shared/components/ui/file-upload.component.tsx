"use client";

import { Paperclip, Upload, X } from "lucide-react";
import {
  useId,
  useRef,
  useState,
  type DragEvent,
  type HTMLAttributes,
} from "react";

import { Button } from "@/shared/components/ui/button.component";
import { IconButton } from "@/shared/components/ui/icon-button.component";
import { Progress } from "@/shared/components/ui/progress.component";
import { cn } from "@/shared/utils/cn";

export interface FileUploadItem {
  file: File;
  progress?: number;
}

export interface FileUploadProps extends HTMLAttributes<HTMLDivElement> {
  files?: FileUploadItem[];
  accept?: string;
  multiple?: boolean;
  onFiles?: (files: File[]) => void;
  onRemove?: (file: File) => void;
}

export function FileUpload({
  className,
  files = [],
  accept,
  multiple,
  onFiles,
  onRemove,
  ...props
}: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  function emit(fileList: FileList | null) {
    if (!fileList || !onFiles) return;
    onFiles(Array.from(fileList));
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    emit(event.dataTransfer.files);
  }

  return (
    <div className={cn("space-y-4", className)} {...props}>
      <div
        className={cn(
          "rounded-xl border border-dashed px-6 py-8 text-center transition-colors",
          dragging
            ? "border-ui-primary bg-ui-primary/5"
            : "border-ui-border bg-ui-card",
        )}
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragging(false);
        }}
        onDrop={handleDrop}
      >
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          onChange={(event) => emit(event.target.files)}
        />
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-ui-accent text-ui-muted-foreground">
          <Upload className="size-5" />
        </div>
        <h3 className="mt-4 text-sm font-semibold">Upload files</h3>
        <p className="mt-1 text-sm text-ui-muted-foreground">
          Drag and drop files here or browse from your device.
        </p>
        <Button className="mt-4" variant="outline" onClick={() => inputRef.current?.click()}>
          Choose files
        </Button>
      </div>
      {files.length > 0 ? (
        <div className="space-y-2">
          {files.map((item) => (
            <div
              key={`${item.file.name}-${item.file.size}`}
              className="rounded-xl border border-ui-border bg-ui-card p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ui-accent text-ui-muted-foreground">
                  <Paperclip className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.file.name}</p>
                  <p className="text-xs text-ui-muted-foreground">
                    {(item.file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                {onRemove ? (
                  <IconButton
                    aria-label={`Remove ${item.file.name}`}
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemove(item.file)}
                  >
                    <X className="size-4" />
                  </IconButton>
                ) : null}
              </div>
              {typeof item.progress === "number" ? (
                <Progress className="mt-3" value={item.progress} />
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
