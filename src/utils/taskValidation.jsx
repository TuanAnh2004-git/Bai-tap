export const validateTaskName = (taskName, tasks, currentId = null) => {
  if (!taskName.trim()) return "Tên công việc không được phép để trống!";
  const isDuplicate = tasks.some(
    (t) => t.name.toLowerCase() === taskName.toLowerCase() && t.id !== currentId
  );
  if (isDuplicate) return "Tên công việc đã tồn tại!";
  return null;
};
