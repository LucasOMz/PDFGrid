let pendingFiles: File[] = [];

export function stageStudioFiles(files: File[]) {
  pendingFiles = files;
}

export function takeStudioFiles(): File[] {
  const files = pendingFiles;
  pendingFiles = [];
  return files;
}
