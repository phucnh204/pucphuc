import { toast } from "sonner";

type NotifyType = "success" | "error" | "info" | "warning";

interface NotifyOptions {
  duration?: number;
  description?: string;
}

/**
 * Thông báo cơ bản (Sonner)
 */
export const notify = (type: NotifyType, content: string, options?: NotifyOptions) => {
  const { duration = 3000, description } = options || {};

  switch (type) {
    case "success":
      toast.success(content, { description, duration });
      break;
    case "error":
      toast.error(content, { description, duration });
      break;
    case "info":
      toast(content, { description, duration });
      break;
    case "warning":
      toast.warning(content, { description, duration });
      break;
  }
};

/**
 * Thông báo theo entity/action
 */
export const notifyAction = (
  entity: string,
  action: string,
  success: boolean,
  options?: NotifyOptions
) => {
  const type: NotifyType = success ? "success" : "error";
  const content = success
    ? `${action} ${entity} thành công!`
    : `${action} ${entity} thất bại!`;

  notify(type, content, options);
};
